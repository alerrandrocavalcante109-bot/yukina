"use strict";

const { MessageFlags } = require("discord.js");
const { MongoClient, ObjectId } = require("mongodb");
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const languageBridge = require("./idioma/bridge");
const URI=(process.env.MONGODB_URI||"").trim();
const DB=(process.env.MONGODB_DB||"yukina").trim();
let client, db, giveaways, settings;
let connecting;
async function getDb(){
  if(db)return db;
  if(!URI)throw new Error("MONGODB_URI não está configurada.");
  if(!connecting)connecting=(async()=>{
    client=client||new MongoClient(URI,{appName:"Yukina-Drops",serverSelectionTimeoutMS:10000});
    await client.connect();db=client.db(DB);
    giveaways=db.collection("drop_giveaways");settings=db.collection("guild_settings");
    await giveaways.createIndex({guildId:1,status:1,endsAt:1});
    return db;
  })().catch(e=>{connecting=null;client=null;throw e;});
  return connecting;
}
function makeRow(id,disabled=false){
  return new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("yukina-drop:join:"+id).setLabel("Participar do drop").setEmoji("🎁").setStyle(ButtonStyle.Primary).setDisabled(disabled));
}
function makeEmbed(drop,ended=false,winners=[]){
  const end=Math.floor(drop.endsAt/1000);
  const embed=new EmbedBuilder().setColor(0xC58AE8)
    .setTitle("🎁 Drop da Yukina")
    .setDescription("**Prêmio:** "+drop.prize+"\n**Ganhadores:** "+drop.winnerCount+"\n**Participantes:** "+Object.keys(drop.entries||{}).length+"\n\n"+(ended?"🌸 **Drop encerrado!**":"⏳ Encerra <t:"+end+":R>\nClique no botão abaixo para participar."))
    .setFooter({text:"Yukina · Boa sorte sob a luz da lua."})
    .setTimestamp(new Date(drop.createdAt));
  if(ended)embed.addFields({name:"🏆 Resultado",value:winners.length?winners.map((id,i)=>(i+1)+". <@"+id+">").join("\n"):"Ninguém participou deste drop."});
  return embed;
}
async function getConfig(guildId){
  const collection=await getDb().then(()=>settings);
  const doc=await collection.findOne({guildId:String(guildId)},{projection:{"settings.dropSystem":1}});
  const config=doc?.settings?.dropSystem||{};
  return {...config,configured:Boolean(doc?.settings?.dropSystem),enabled:config.enabled!==false,roles:Array.isArray(config.roles)?config.roles:[]};
}
async function finish(clientRef,id){
  await getDb();
  const drop=await giveaways.findOne({_id:new ObjectId(id),status:"active"});
  if(!drop)return;
  if(Date.now()<Number(drop.endsAt)){schedule(clientRef,drop);return;}
  timers.delete(String(drop._id));
  const pool=[];
  for(const [userId,entry] of Object.entries(drop.entries||{})){
    const tickets=Math.max(1,Math.min(1001,Number(entry.tickets)||1));
    for(let i=0;i<tickets;i++)pool.push(userId);
  }
  const winners=[];
  while(pool.length&&winners.length<drop.winnerCount){
    const picked=pool[Math.floor(Math.random()*pool.length)];
    if(!winners.includes(picked))winners.push(picked);
    for(let i=pool.length-1;i>=0;i--)if(pool[i]===picked)pool.splice(i,1);
  }
  await giveaways.updateOne({_id:drop._id,status:"active"},{$set:{status:"ended",winners,endedAt:Date.now()}});
  const channel=await clientRef.channels.fetch(drop.channelId).catch(()=>null);
  const message=channel?await channel.messages.fetch(drop.messageId).catch(()=>null):null;
  if(message)await message.edit({embeds:[makeEmbed({...drop,status:"ended"},true,winners)],components:[makeRow(id,true)]}).catch(()=>{});
  if(channel&&winners.length){const languageOwner=winners[0]||drop.creatorId;const payload=await languageBridge.localizePayload(languageOwner,{content:"🌸 Parabéns aos ganhadores do drop **"+drop.prize+"**: "+winners.map(id=>"<@"+id+">").join(", ")+"!",allowedMentions:{users:winners}});await channel.send(payload).catch(()=>{});}
  if(drop.dmWinners){
    for(const userId of winners){
      const user=await clientRef.users.fetch(userId).catch(()=>null);
      if(user){const payload=await languageBridge.localizePayload(userId,"🌸 Você ganhou o drop **"+drop.prize+"** no servidor **"+drop.guildName+"**!");await user.send(payload).catch(()=>{});}
    }
  }
}
const timers=new Map();
function schedule(clientRef,drop){
  const old=timers.get(String(drop._id));if(old)clearTimeout(old);
  const delay=Math.max(0,Number(drop.endsAt)-Date.now());
  const timer=setTimeout(()=>finish(clientRef,String(drop._id)).catch(e=>console.error("[Drop] Falha ao encerrar:",e)),Math.min(delay,2147483647));
  timer.unref?.();timers.set(String(drop._id),timer);
}
async function initialize(clientRef){
  await getDb();
  const active=await giveaways.find({status:"active"}).toArray();
  for(const drop of active)schedule(clientRef,drop);
}
async function create(clientRef,{guild,channel,creator,tempo,winnerCount,prize}){
  await getDb();
  const config=await getConfig(guild.id);
  if(!config.configured||!config.enabled)throw new Error("Configure e salve o sistema de Drop no painel deste servidor antes de iniciar um drop.");
  const now=Date.now(),endsAt=now+tempo;
  const drop={guildId:guild.id,guildName:guild.name,channelId:channel.id,messageId:null,creatorId:creator.id,prize,winnerCount,createdAt:now,endsAt,status:"active",entries:{},roles:config.roles,configSnapshot:config,dmWinners:false};
  const result=await giveaways.insertOne(drop);
  const id=String(result.insertedId);
  try{
    const payload=await languageBridge.localizePayload(creator.id,{embeds:[makeEmbed(drop)],components:[makeRow(id)],allowedMentions:{parse:[]}});
    const message=await channel.send(payload);
    await giveaways.updateOne({_id:result.insertedId},{$set:{messageId:message.id}});
    drop.messageId=message.id;drop._id=result.insertedId;schedule(clientRef,drop);
    return {id,message};
  }catch(error){await giveaways.deleteOne({_id:result.insertedId});throw error;}
}
async function findActive(guildId,channelId,messageId){
  await getDb();
  const filter={guildId:String(guildId),channelId:String(channelId),status:"active"};
  if(messageId)filter.messageId=String(messageId);
  return giveaways.find(filter).sort({createdAt:-1}).limit(1).next();
}
async function join(interaction,id){
  await getDb();
  const drop=await giveaways.findOne({_id:new ObjectId(id),status:"active"});
  if(!drop)return interaction.reply({content:"🌙 Este drop já foi encerrado ou não está mais disponível.",flags: MessageFlags.Ephemeral});
  if(Date.now()>=drop.endsAt){await finish(interaction.client,id);return interaction.reply({content:"🌙 O tempo deste drop acabou.",flags: MessageFlags.Ephemeral});}
  const member=await interaction.guild.members.fetch(interaction.user.id).catch(()=>null);
  if(!member)return interaction.reply({content:"❄️ Não consegui localizar seu membro no servidor.",flags: MessageFlags.Ephemeral});
  const config=drop.configSnapshot||{};
  const hasRole = roleId => member.roles.cache.has(String(roleId));
  const blocked=config.blockedRoles?.enabled===true
    && (config.blockedRoles.roleIds||[]).some(hasRole);
  if(blocked){
    return interaction.reply({content:"🚫 Você possui um cargo que está impedido de participar deste drop.",flags: MessageFlags.Ephemeral});
  }

  const ignoresRequirements=config.ignoreRequirements?.enabled===true
    && (config.ignoreRequirements.roleIds||[]).some(hasRole);
  if(!ignoresRequirements){
    const roleRequirement=config.requirements?.role;
    if(roleRequirement?.enabled===true){
      const requiredRoleId=String(roleRequirement.roleId||"");
      if(!requiredRoleId||!hasRole(requiredRoleId)){
        const requiredRole=requiredRoleId?interaction.guild.roles.cache.get(requiredRoleId):null;
        return interaction.reply({
          content:"🔒 Para participar deste drop, você precisa possuir o cargo obrigatório"+(requiredRole?" **@"+requiredRole.name+"**.":"."),
          flags: MessageFlags.Ephemeral
        });
      }
    }

    const levelRequirement=config.requirements?.level;
    if(levelRequirement?.enabled===true){
      const memberData=require("../member-data");
      await memberData.initialize();
      const record=memberData.getRecord(drop.guildId,interaction.user.id);
      const xp=Math.max(0,Number(record.xp)||0);
      const currentLevel=Math.floor(xp/1000);
      const required=Math.max(1,Number(levelRequirement.value)||1);
      if(currentLevel<required){
        return interaction.reply({
          content:"🌙 Você ainda não atingiu o nível mínimo deste drop.\\n**Seu nível:** "+currentLevel+" / "+required+"\\n**XP atual:** "+xp.toLocaleString("pt-BR"),
          flags: MessageFlags.Ephemeral
        });
      }
    }

    const messageRequirement=config.requirements?.messages;
    if(messageRequirement?.enabled===true){
      const messageCounter=require("./message-counter");
      const stats=await messageCounter.getStats(drop.guildId,interaction.user.id);
      const required=Math.max(1,Number(messageRequirement.value)||1);
      if(stats.total<required){
        return interaction.reply({
          content:"💬 Você ainda não atingiu o requisito de mensagens deste drop.\n**Mensagens válidas:** "+stats.total+" / "+required,
          flags: MessageFlags.Ephemeral
        });
      }
    }
  }

  const extraConfig=config.extraEntries||{};
  const extraRoles=extraConfig.enabled===true&&Array.isArray(extraConfig.roles)?extraConfig.roles:[];
  const legacyRoles=Array.isArray(drop.roles)?drop.roles:[];
  const roles=extraRoles.length?extraRoles:legacyRoles;
  const extra=roles.filter(rule=>hasRole(rule.id)).reduce((sum,rule)=>sum+Math.max(0,Math.min(1000,Number(rule.entries??rule.extras)||0)),0);
  const tickets=1+extra;
  await giveaways.updateOne({_id:drop._id,status:"active"},{$set:{["entries."+interaction.user.id]:{tickets,joinedAt:Date.now()}}});
  return interaction.reply({content:"🎁 Você está participando! Suas chances foram registradas com **"+tickets+" entrada(s)**.",flags: MessageFlags.Ephemeral});
}
module.exports={create,join,initialize,finish,findActive};
