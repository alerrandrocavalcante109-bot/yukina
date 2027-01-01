const { MongoClient } = require("mongodb");
const { EmbedBuilder } = require("discord.js");
const LORITTA = "297153970613387264";
const DISBOARD = "302050872383242240";
const COOLDOWN = 2 * 60 * 60 * 1000;
const DEFAULT_MESSAGE = "✦ **UM NOVO BUMP ESTÁ DISPONÍVEL** ✦\n\nO tempo de espera chegou ao fim. Está na hora de impulsionar nossa comunidade mais uma vez!\n\n✧ Utilize {comando} e faça seu bump.\n\nSua participação fortalece nossa comunidade e mantém tudo em movimento. 🌙\n\n{cargo}";
let client, dbPromise;
async function db() {
  if (!dbPromise) {
    dbPromise = (async () => {
      if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI ausente");
      client = new MongoClient(process.env.MONGODB_URI, { appName: "Yukina-Rewards" });
      await client.connect();
      const d = client.db(process.env.MONGODB_DB || "yukina");
      await Promise.all(["bump_configs"].map(n => d.collection(n).createIndex({guildId:1},{unique:true})));
      await d.collection("economy_balances").createIndex({userId:1},{unique:true,name:"unique_global_user_balance"});
      return d;
    })().catch(e => { dbPromise = null; throw e; });
  }
  return dbPromise;
}
function parseRep(content) {
  const text = String(content || "").replace(/\\s+/g, " ").trim();
  // A resposta da Loritta pode ser disparada por comando slash ou por prefixo.
  // Só reconhecemos a confirmação emitida pela própria Loritta, nunca a mensagem de comando do usuário.
  const patterns = [
    /<@!?(\\d+)>\\s+deu\\s+(?:uma\\s+)?(?:\\+?1\\s+)?reputa(?:ç|c)[aã]o\\s+para\\s+<@!?(\\d+)>/iu,
    /<@!?(\\d+)>\\s+(?:has\\s+)?(?:given|gave)\\s+(?:a\\s+)?reputation\\s+to\\s+<@!?(\\d+)>/iu
  ];
  let m = null;
  for (const pattern of patterns) { m = text.match(pattern); if (m) break; }
  if (!m || m[1] === m[2]) return null;
  return { giverId:m[1], userId:m[2] };
}
function bumpUser(message) {
  const actor = message.interactionMetadata?.user?.id || message.interaction?.user?.id;
  if (actor && actor !== DISBOARD) return String(actor);
  const mentioned = message.mentions?.users;
  return mentioned?.size === 1 ? mentioned.first()?.id || null : null;
}
function isBump(content) { return /\bbump (?:done|successful|completed)\b|\bbump (?:realizado|concluído|concluido|feito)\b/iu.test(String(content || "")); }
function textOf(m) { const parts=[m.content];
  for(const e of m.embeds || []) parts.push(e.title,e.description,e.author?.name,e.footer?.text,...(e.fields || []).flatMap(f=>[f.name,f.value]));
  function walk(c) {
    if(!c) return;
    const v=c.data || c;
    if(typeof v.content==="string") parts.push(v.content);
    for(const child of c.components || []) walk(child);
    if(c.accessory) walk(c.accessory);
  }
  for(const c of m.components || []) walk(c);
  return parts.filter(Boolean).join("\n"); }
async function reward(kind, m, userId, giverId) {
  const d = await db(), configs = d.collection(kind+"_configs"), ledger = d.collection(kind+"_rewards");
  const guildId = m.guildId, now = new Date();
  const session = client.startSession();
  try {
    let paid = false;
    await session.withTransaction(async () => {
      const config = kind === "bump" ? await configs.findOne({guildId, enabled:true, channelId:m.channelId}, {session}) : null;
      if (kind === "bump" && !config) { console.warn("[Bump] Canal sem configuração ativa:", guildId, m.channelId); return; }
      const amount = kind === "bump" ? (config.amount ?? 50000) : 10000;
      if (!Number.isSafeInteger(amount) || amount <= 0) return;
      if (kind === "bump") {
        const claim = await configs.updateOne({_id:config._id, $or:[{nextAt:{$exists:false}},{nextAt:null},{nextAt:{$lte:now}}]}, {$set:{nextAt:new Date(now.getTime()+COOLDOWN), reminded:false, lastUserId:userId}}, {session});
        if (!claim.modifiedCount) return;
      }
      await ledger.insertOne({_id:String(m.id),guildId,userId,giverId:giverId || null,amount,createdAt:now}, {session});
      await d.collection("economy_balances").updateOne({userId},{$inc:{balance:amount},$set:{updatedAt:now},$setOnInsert:{userId,createdAt:now}},{upsert:true,session});
      paid = true;
    });
    return paid;
  } catch(e) { if(e.code===11000) return false; throw e; } finally { await session.endSession(); }
}
function render(template, guild, config) {
  const vals={servidor:guild.name,canal:"<#"+config.channelId+">",cargo:config.roleId?"<@&"+config.roleId+">":"",comando:"/bump"};
  return String(template || DEFAULT_MESSAGE).replace(/\{(servidor|canal|cargo|comando)\}/g,(_,k)=>vals[k]);
}
async function sendWithRetry(channel, payload, label) {
  let lastError;
  for (let attempt=1; attempt<=3; attempt++) {
    try {
      return await channel.send(payload);
    } catch (error) {
      lastError=error;
      console.error("[Bump] Falha ao enviar " + label + " (tentativa " + attempt + "/3):", error.message);
      if (attempt < 3) await new Promise(resolve=>setTimeout(resolve, 1000 * attempt));
    }
  }
  throw lastError;
}
function install(bot) {
  bot.on("messageCreate", async m => {
    if (!m.guildId || !m.author?.bot) return;
    try {
      const content=textOf(m);
      if(m.author.id===DISBOARD) console.log("[DISBOARD] Mensagem recebida:",m.id,JSON.stringify(content), "interação:",m.interactionMetadata?.user?.id || m.interaction?.user?.id || "ausente", "menções:", [...m.mentions.users.keys()]);
      if(m.author.id===LORITTA) {
        const p=parseRep(content);
        if (p) {
          // A recompensa pertence a quem RECEBEU a reputação; o autor da rep fica como giverId.
          const paid = await reward("loritta", m, p.userId, p.giverId);
          console.log("[Loritta] Resultado:", m.id, "servidor:", m.guildId, "quem deu:", p.giverId, "quem recebeu:", p.userId, "pago:", paid);
          if (paid) {
            const channel = await bot.channels.fetch(m.channelId).catch(() => null);
            if (channel?.isTextBased() && channel.send) {
              const embed = new EmbedBuilder()
                .setColor(0x8B5CF6)
                .setTitle("✦ REPUTAÇÃO RECONHECIDA ✦")
                .setDescription("<@" + p.userId + ">, sua reputação foi confirmada pela Loritta e sua recompensa foi registrada! 🌙")
                .addFields({ name: "✧ RECOMPENSA CONCEDIDA", value: "**+10.000 Kizunas**", inline: true })
                .setFooter({ text: "Yukina • Recompensas da comunidade" });
              await sendWithRetry(channel, { embeds: [embed], allowedMentions: { parse: [], users: [p.userId] } }, "confirmação da reputação");
            }
          }
        } else {
          console.log("[Loritta] Mensagem recebida sem formato de reputação reconhecido:", m.id, JSON.stringify(content));
        }
      } else if(m.author.id===DISBOARD && isBump(content)) {
        const userId=bumpUser(m);
        if(userId) {
          const paid=await reward("bump",m,String(userId));
          console.log("[Bump] Resultado:",m.id,userId,paid);
          if(paid) {
            const config=await (await db()).collection("bump_configs").findOne({guildId:m.guildId,enabled:true,channelId:m.channelId});
            const channel=await bot.channels.fetch(m.channelId);
            if(config && channel?.isTextBased()) {
              const amount=config.amount ?? 50000;
              const embed=new EmbedBuilder()
                .setColor(0x8B5CF6)
                .setTitle("✦ BUMP REALIZADO COM SUCESSO ✦")
                .setDescription("<@" + userId + ">, sua contribuição foi registrada e reconhecida!\n\nGraças a você, nossa comunidade ganha mais visibilidade e continua crescendo. Receba nosso agradecimento por fazer parte desse movimento. 🌙")
                .addFields(
                  {name:"✧ RECOMPENSA CONCEDIDA",value:"**+" + amount.toLocaleString("pt-BR") + " Kizunas**",inline:true},
                  {name:"⏳ PRÓXIMA OPORTUNIDADE",value:"Um novo bump estará disponível em **2 horas**.",inline:true}
                )
                .setFooter({text:"Yukina • Sua presença faz a diferença"});
              await sendWithRetry(channel,{embeds:[embed],allowedMentions:{parse:[],users:[String(userId)]}},"confirmação do bump");
            }
          }
        }
        else console.warn("[Bump] Confirmação sem usuário identificável:",m.id,JSON.stringify(content));
      }
    } catch(e) { console.error("[Recompensas]",e); }
  });
  let running=false;
  async function tick() {
    if(running) return; running=true;
    try {
      const d=await db(), col=d.collection("bump_configs");
      const due=await col.find({enabled:true,reminded:false,nextAt:{$lte:new Date()}}).toArray();
      for(const c of due) {
        const token=require("node:crypto").randomUUID(), now=new Date();
        const claim=await col.updateOne({_id:c._id,reminded:false,nextAt:c.nextAt,$or:[{leaseUntil:{$exists:false}},{leaseUntil:{$lte:now}}]},{$set:{lease:token,leaseUntil:new Date(+now+120000)}});
        if(!claim.modifiedCount) continue;
        try {
          const guild=await bot.guilds.fetch(c.guildId), channel=await guild.channels.fetch(c.channelId);
          if(!channel?.isTextBased()) throw new Error("Canal inválido");
          const embed=new EmbedBuilder()
            .setColor(0x8B5CF6)
            .setTitle("🔔 BUMP DISPONÍVEL!")
            .setDescription(render(c.message,guild,c))
            .setFooter({text:"Yukina • Lembrete de bump"});
          await sendWithRetry(channel,{embeds:[embed],allowedMentions:{parse:[],roles:c.mentionRole && c.roleId?[c.roleId]:[]}},"lembrete de bump");
          await col.updateOne({_id:c._id,lease:token},{$set:{reminded:true},$unset:{lease:"",leaseUntil:""}});
        } catch(e) { console.error("[Bump] Lembrete:",e.message); }
      }
    } catch(e) {console.error("[Recompensas] Lembretes:",e.message);} finally {running=false;}
  }
  tick(); const timer=setInterval(tick,30000); timer.unref();
  console.log("[Recompensas] Loritta e DISBOARD iniciados.");
}
module.exports={db,install,parseRep,bumpUser,isBump,render,LORITTA,DISBOARD,COOLDOWN,DEFAULT_MESSAGE};
