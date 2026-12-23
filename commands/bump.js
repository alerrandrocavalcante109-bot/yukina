"use strict";
const { SlashCommandBuilder, EmbedBuilder, MessageFlags } = require("discord.js");
const { MongoClient } = require("mongodb");
const uri = (process.env.MONGODB_URI || "").trim();
let connection;
async function db() {
  if (!uri) throw new Error("MONGODB_URI ausente");
  if (!connection) {
    const client = new MongoClient(uri, { appName: "Yukina-Bump", serverSelectionTimeoutMS: 10000 });
    connection = client.connect().then(() => client.db((process.env.MONGODB_DB || "yukina").trim())).catch(e => { connection = null; throw e; });
  }
  return connection;
}
const COOLDOWN = 2 * 60 * 60 * 1000;
const categories = ["Anime e Mangá", "Jogos", "Comunidades", "Amizade", "Música", "Programação", "Tecnologia", "RPG", "Estudos", "Entretenimento", "Arte", "Economia", "Outros"];
const rewards = [2500, 2000, 1500, 1000, 500];
const color = 0xC58AE8;
const day = () => new Intl.DateTimeFormat("en-CA", {timeZone:"America/Sao_Paulo", year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const data = new SlashCommandBuilder().setName("bump").setDescription("Divulgue seu servidor na Yukina").setDMPermission(false)
 .addSubcommand(s => s.setName("divulgar").setDescription("Impulsione o servidor"))
 .addSubcommand(s => s.setName("configurar").setDescription("Configure a divulgação (administrador)")
   .addStringOption(o => o.setName("descricao").setDescription("Descrição do servidor").setRequired(true).setMaxLength(500))
   .addStringOption(o => o.setName("categoria").setDescription("Categoria").setRequired(true).addChoices(...categories.map(c=>({name:c,value:c}))))
   .addStringOption(o => o.setName("convite").setDescription("Link de convite do Discord").setRequired(true).setMaxLength(100)))
 .addSubcommand(s => s.setName("perfil").setDescription("Veja o perfil de divulgação"))
 .addSubcommand(s => s.setName("ranking").setDescription("Veja os servidores mais impulsionados"))
 .addSubcommand(s => s.setName("estatisticas").setDescription("Veja os números da divulgação"))
 .addSubcommand(s => s.setName("desativar").setDescription("Desative a divulgação (administrador)"));
function invite(value) {
  const m = String(value || "").trim().match(/^https:\/\/(?:discord\.gg\/|(?:www\.)?discord(?:app)?\.com\/invite\/)([a-zA-Z0-9-]+)\/?$/);
  return m && m[1];
}
function embed(title, description) { return new EmbedBuilder().setColor(color).setTitle(title).setDescription(description).setTimestamp(); }
async function run(ctx) {
  const { guild, user, member, client, sub, options, reply } = ctx;
  if (!guild) return reply("Use este comando em um servidor.", true);
  const admin = member?.permissions?.has?.("Administrator") || member?.permissions?.has?.(8n);
  if (["configurar","desativar"].includes(sub) && !admin) return reply("Apenas administradores podem alterar a divulgação.", true);
  const database = await db();
  const servers = database.collection("bump_servers");
  const history = database.collection("bump_history");
  const guildId = String(guild.id);
  if (sub === "configurar") {
    if (!options.descricao || Array.from(options.descricao.trim()).length > 500) return reply('A descrição deve ter no máximo 500 caracteres.', true);
    const code = invite(options.convite);
    if (!code) return reply("Informe um convite válido do Discord.", true);
    const inv = await client.fetchInvite(code).catch(()=>null);
    if (!inv || inv.guild?.id !== guildId) return reply("O convite precisa pertencer a este servidor e estar válido.", true);
    await servers.updateOne({_id:guildId}, {$set:{guildId, name:guild.name, icon:guild.iconURL({size:256}) || null, banner:guild.bannerURL({size:4096,extension:"png"}) || null, description:options.descricao.trim(), category:options.categoria, invite:"https://discord.gg/"+code, enabled:true, updatedAt:new Date()}, $setOnInsert:{bumps:0,nextAt:0,createdAt:new Date()}}, {upsert:true});
    return reply("🌸 Divulgação configurada! Use /bump divulgar.", true);
  }
  if (sub === "ranking") {
    const top = await servers.find({enabled:true}).sort({bumps:-1,_id:1}).limit(10).toArray();
    return reply({embeds:[embed("🏆 Ranking de Bump", top.map((s,i)=>`**${i+1}.** ${String(s.name).replace(/[@\x60*]/g,"")} — ${s.bumps || 0} bumps`).join("\n") || "Nenhum servidor divulgado.") ]});
  }
  const server = await servers.findOne({_id:guildId});
  if (!server?.enabled) return reply("A divulgação ainda não está ativa. Um administrador deve usar /bump configurar.", true);
  if (sub === "desativar") {
    await servers.updateOne({_id:guildId},{$set:{enabled:false}});
    return reply("Divulgação desativada.",true);
  }
  if (sub === "perfil" || sub === "estatisticas") {
    return reply({embeds:[embed("🌸 "+server.name, server.description+"\n\nCategoria: "+server.category+"\nBumps: "+(server.bumps || 0)+"\nConvite: "+server.invite)]});
  }
  if (sub !== "divulgar") return reply("Subcomando desconhecido.",true);
  const now = Date.now();
  if (server.nextAt > now) return reply("⏳ Próximo Bump <t:"+Math.ceil(server.nextAt/1000)+":R>.",true);
  const code = invite(server.invite);
  const inv = code && await client.fetchInvite(code).catch(()=>null);
  if (!inv || inv.guild?.id !== guildId) return reply("O convite não está válido. Atualize a configuração.",true);
  // A reserva atômica impede dois bumps simultâneos no mesmo servidor.
  const claim = await servers.updateOne({_id:guildId,enabled:true,nextAt:{$lte:now}},{$set:{nextAt:now+COOLDOWN,lastBumpAt:new Date(now),lastUserId:user.id},$inc:{bumps:1}});
  if (!claim.modifiedCount) return reply("⏳ Outro membro já impulsionou este servidor.",true);
  // Limite de cinco recompensas por usuário/dia; atualização atômica.
  const key = String(user.id)+":"+day();
  const counters = database.collection("bump_daily");
  await counters.updateOne({_id:key},{$setOnInsert:{count:0}},{upsert:true});
  const counter = await counters.findOneAndUpdate({_id:key,count:{$lt:5}},{$inc:{count:1}},{returnDocument:"before"});
  const reward = counter ? rewards[counter.count] : 0;
  await servers.updateOne({_id:guildId}, {$set:{name:guild.name, icon:guild.iconURL({size:256}) || null, banner:guild.bannerURL({size:4096,extension:"png"}) || null}});
  const eventId = guildId+":"+now;
  await history.insertOne({_id:eventId,guildId,userId:user.id,at:new Date(now),reward});
  if (reward) {
    // O identificador impede crédito repetido caso o mesmo evento seja reprocessado.
    await database.collection("economy_balances").updateOne({userId:String(user.id),bumpCredits:{$ne:eventId}},
      {$inc:{balance:reward},$addToSet:{bumpCredits:eventId},$set:{updatedAt:new Date(now)},$setOnInsert:{userId:String(user.id),createdAt:new Date(now)}},{upsert:true});
  }
  // A divulgação por DM usa o mesmo evento de Bump, sem temporizador próprio.
  require("../components/buttons/bump-dm").send(client,guildId).catch(e=>console.error("[Bump DM]",e.message));
  return reply({embeds:[embed("🌸 Bump realizado!", "O servidor foi impulsionado com sucesso.\n\nRecompensa: **+"+reward+" KZ**\nPróximo Bump: <t:"+Math.ceil((now+COOLDOWN)/1000)+":R>")]});
}
async function safe(ctx) {
  try { return await run(ctx); }
  catch(e) { console.error("[Yukina Bump]",e); return ctx.reply("Não foi possível concluir o Bump. Tente novamente mais tarde.",true); }
}
module.exports = {data, aliases:["bump","impulsionar","divulgar"], 
 async execute(i) {
  const sub=i.options.getSubcommand();
  return safe({guild:i.guild,user:i.user,member:i.member,client:i.client,sub,options:{descricao:i.options.getString("descricao"),categoria:i.options.getString("categoria"),convite:i.options.getString("convite")},reply:(p,priv)=>i.reply(typeof p==="string"?{content:p,...(priv?{flags:MessageFlags.Ephemeral}:{})}:p)});
 },
 async prefixExecute(m,args=[]) {
  const sub=(args[0]||"divulgar").toLowerCase();
  const options={};
  if(sub==="configurar") { const parts=args.slice(1).join(" ").split("|").map(s=>s.trim()); [options.descricao,options.categoria,options.convite]=parts;
    if(!options.descricao||options.descricao.length>500||!categories.includes(options.categoria)||!options.convite) return m.reply("Use: Ybump configurar descrição | categoria | convite"); }
  return safe({guild:m.guild,user:m.author,member:m.member,client:m.client,sub,options,reply:p=>m.reply(p)});
 }
};
