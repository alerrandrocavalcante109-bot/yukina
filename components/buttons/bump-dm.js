"use strict";
const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require("discord.js");
const { MongoClient } = require("mongodb");
let connection;
async function db() {
  if (!connection) {
    const uri=(process.env.MONGODB_URI||"").trim();
    if (!uri) throw new Error("MONGODB_URI ausente");
    const client=new MongoClient(uri,{appName:"Yukina-Bump-DM",serverSelectionTimeoutMS:10000});
    connection=client.connect().then(()=>client.db((process.env.MONGODB_DB||"yukina").trim())).catch(e=>{connection=null;throw e});
  }
  return connection;
}
const id="bumpdm:";
function row(first) {
  const r=new ActionRowBuilder();
  if(first) r.addComponents(new ButtonBuilder().setCustomId(id+"on").setLabel("Continuar recebendo").setStyle(ButtonStyle.Success));
  return r.addComponents(new ButtonBuilder().setCustomId(id+"off").setLabel("Desativar divulgações").setStyle(ButtonStyle.Secondary));
}
async function handle(i) {
  const d=await db(), prefs=d.collection("bump_dm_preferences");
  const enabled=i.customId===id+"on";
  await prefs.updateOne({_id:i.user.id},{$set:{status:enabled?"enabled":"disabled",updatedAt:new Date()}},{upsert:true});
  await i.update({components:[]});
  await i.followUp({content:enabled?"🌸 Você continuará recebendo divulgações.":"🔕 Divulgações desativadas.",flags:MessageFlags.Ephemeral});
}
async function send(client,guildId) {
  const d=await db(), prefs=d.collection("bump_dm_preferences"), sent=d.collection("bump_dm_sent");
  const servers=await d.collection("bump_servers").find({enabled:true,_id:{$ne:guildId}}).toArray();
  const valid=servers.filter(s=>/^https:\/\/discord\.gg\/[a-zA-Z0-9-]+$/.test(s.invite||""));
  const guild=client.guilds.cache.get(guildId);
  if(!guild || !valid.length) return;
  let members;
  try { members=await guild.members.fetch(); } catch(e) { console.error("[Bump DM] membros indisponíveis",e.message); return; }
  const candidates=members.filter(m=>!m.user.bot).map(m=>m.user.id);
  for(let n=candidates.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[candidates[n],candidates[j]]=[candidates[j],candidates[n]];}
  const target=10+Math.floor(Math.random()*11);
  let count=0;
  for(const userId of candidates) {
    if(count>=target) break;
    const pref=await prefs.findOne({_id:userId});
    if(pref && pref.status!=="enabled") continue;
    const choices=[];
    for(const s of valid) {
      if(guild.members.cache.get(userId) && client.guilds.cache.get(String(s._id))?.members.cache.has(userId)) continue;
      if(!await sent.findOne({_id:userId+":"+s._id})) choices.push(s);
    }
    if(!choices.length) continue;
    const s=choices[Math.floor(Math.random()*choices.length)];
    // Reserve the first contact and each advertisement before sending.
    if(!pref) {
      try { await prefs.insertOne({_id:userId,status:"pending",updatedAt:new Date()}); }
      catch(e) { if(e.code===11000) continue; throw e; }
    } else {
      const current=await prefs.findOne({_id:userId,status:"enabled"});
      if(!current) continue;
    }
    try { await sent.insertOne({_id:userId+":"+s._id,at:new Date()}); }
    catch(e) { if(e.code===11000) continue; throw e; }
    const first=!pref;
    const embed=new EmbedBuilder().setColor(0xC58AE8).setTitle("🌸 "+String(s.name||"Comunidade").slice(0,240))
      .setDescription((first?"A Yukina divulga comunidades participantes do Bump. Escolha abaixo se deseja continuar recebendo estas divulgações na DM.\n\n":"")+String(s.description||"Conheça esta comunidade.").slice(0,500))
      .addFields({name:"Categoria",value:String(s.category||"Outros").slice(0,1024),inline:true},{name:"Membros",value:String(s.members||"—"),inline:true});
    if(s.icon && /^https:\/\//.test(s.icon)) embed.setThumbnail(s.icon);
    if(s.banner && /^https:\/\//.test(s.banner)) embed.setImage(s.banner);
    const link=new ActionRowBuilder().addComponents(new ButtonBuilder().setLabel("Entrar no servidor").setStyle(ButtonStyle.Link).setURL(s.invite));
    try { const user=await client.users.fetch(userId); await user.send({embeds:[embed],components:[link,row(first)],allowedMentions:{parse:[]}}); count++; }
    catch(e) { await prefs.updateOne({_id:userId},{$set:{status:"disabled",updatedAt:new Date()}}); }
  }
}
module.exports={customId:/^bumpdm:(on|off)$/,execute:handle,send};
