"use strict";
const {SlashCommandBuilder,ActionRowBuilder,ButtonBuilder,ButtonStyle,PermissionFlagsBits}=require("discord.js");
const {getUserLanguage}=require("../systems/idioma");
const {msg}=require("../systems/idioma/locales/silenciar-membro");
const pending=new Map();
function parse(v){const m=String(v||"").trim().match(/^(\d{1,5})\s*(m|min|minuto|minutos|h|hora|horas|d|dia|dias)$/i);if(!m)throw Error("INVALID_DURATION");const n=+m[1],u=m[2].toLowerCase(),ms=n*(/^m/.test(u)?60000:/^h|^hora/.test(u)?3600000:86400000);if(!Number.isSafeInteger(ms)||n<1||ms>2419200000)throw Error("INVALID_DURATION");return ms;}
function fmt(ms){return ms%86400000===0?ms/86400000+" dia(s)":ms%3600000===0?ms/3600000+" hora(s)":Math.ceil(ms/60000)+" minuto(s)";}
async function request({guild,moderator,targetId,reason,duration,reply}){
 const language=await getUserLanguage(moderator.id);
 const t=(key,vars)=>msg(language,key,vars);
 if(!guild)return reply({content:t("guildOnly"),ephemeral:true});
 if(!moderator.permissions.has(PermissionFlagsBits.ModerateMembers))return reply({content:t("noPermission"),ephemeral:true});
 if(targetId===moderator.id||targetId===guild.client.user.id)return reply({content:t("self"),ephemeral:true});
 let ms;try{ms=parse(duration);}catch(e){return reply({content:t("invalidDuration"),ephemeral:true});}
 const target=await guild.members.fetch(targetId).catch(()=>null),bot=guild.members.me||await guild.members.fetchMe().catch(()=>null);
 if(!target)return reply({content:t("notMember"),ephemeral:true});
 if(target.id===guild.ownerId||(moderator.id!==guild.ownerId&&target.roles.highest.position>=moderator.roles.highest.position)||target.roles.highest.position>=bot.roles.highest.position||!target.moderatable)return reply({content:t("hierarchy"),ephemeral:true});
 if(target.isCommunicationDisabled())return reply({content:t("alreadyMuted"),ephemeral:true});
 const token=Date.now().toString(36)+Math.random().toString(36).slice(2,7),safe=String(reason||"Nenhum motivo informado").trim().slice(0,400);
 pending.set(token,{guildId:guild.id,moderatorId:moderator.id,targetId,reason:safe,durationMs:ms,createdAt:Date.now()});
 const timer=setTimeout(()=>pending.delete(token),300000);timer.unref?.();
 const row=new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId("silenciar-membro:confirmar:"+token).setLabel(t("confirmLabel")).setStyle(ButtonStyle.Danger),
  new ButtonBuilder().setCustomId("silenciar-membro:discreto:"+token).setLabel(t("discreetLabel")).setStyle(ButtonStyle.Secondary)
 );
 return reply({content:t("confirmTitle")+"\n"+t("confirmText",{moderator:moderator.id,target:targetId,duration:fmt(ms),reason:safe})+"\n"+t("acceptTime"),components:[row],allowedMentions:{users:[moderator.id,targetId],parse:[]}});
}
module.exports={data:new SlashCommandBuilder().setName("silenciar").setDescription("Comandos de silenciamento da Yukina.").setDMPermission(false).addSubcommand(s=>s.setName("membro").setDescription("Silenciar temporariamente um membro").addUserOption(o=>o.setName("usuario").setDescription("Membro que será silenciado").setRequired(true)).addStringOption(o=>o.setName("duracao").setDescription("30m, 2h ou 3d; máximo 28 dias").setRequired(true).setMaxLength(20)).addStringOption(o=>o.setName("motivo").setDescription("Motivo do silenciamento").setMaxLength(400))),aliases:["mute","silenciar","silence","timeout","ミュート","黙らせる","muter","réduire"],async execute(i){return request({guild:i.guild,moderator:i.member,targetId:i.options.getUser("usuario",true).id,duration:i.options.getString("duracao"),reason:i.options.getString("motivo"),reply:p=>i.reply(p)});},async prefixExecute(m){const language=await getUserLanguage(m.author.id);const u=m.mentions.users.first();if(!u)return m.reply(msg(language,"prefixUsage"));const body=m.content.replace(/^\s*[Yy](?:silenciar|mute)\b/i,"").replace(new RegExp("<@!?"+u.id+">"),"").trim(),match=body.match(/^(\S+)\s*([\s\S]*)$/);if(!match)return m.reply(msg(language,"missingDuration"));return request({guild:m.guild,moderator:m.member,targetId:u.id,duration:match[1],reason:match[2],reply:p=>m.reply(p)});},_pending:pending};
