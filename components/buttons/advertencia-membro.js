"use strict";
const { PermissionFlagsBits, MessageFlags } = require("discord.js");
const command = require("../../commands/advertir-membro");
const memberData = require("../../member-data");
const idioma = require("../../systems/idioma");
const LOCALES = require("../../systems/idioma/locales/warnings");
function translator(language) {
 const locale = LOCALES[language] || LOCALES["pt-BR"];
 return (key, vars = {}) => String(locale[key] || LOCALES["en-US"][key] || key)
  .replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => Object.prototype.hasOwnProperty.call(vars,name) ? String(vars[name]) : "");
}
module.exports={customId:/^advertencia-membro:(confirmar|discreto):([a-z0-9]+)$/i,async execute(i){
 const [,mode,token]=i.customId.match(/^advertencia-membro:(confirmar|discreto):([a-z0-9]+)$/i),item=command._pending.get(token);
 const language=await idioma.getUserLanguage(i.user.id), t=translator(language);
 if(!item)return i.update({content:t("confirmationUsed"),components:[]});
 if(i.user.id!==item.moderatorId)return i.reply({content:t("confirmationOwner"),flags:MessageFlags.Ephemeral});
 if(Date.now()-item.createdAt>300000){command._pending.delete(token);return i.update({content:t("confirmationExpired"),components:[]});}
 const g=await i.client.guilds.fetch(item.guildId).catch(()=>null),m=g&&await g.members.fetch(item.moderatorId).catch(()=>null),target=g&&await g.members.fetch(item.targetId).catch(()=>null);
 if(!g||!m||!target||!m.permissions.has(PermissionFlagsBits.ModerateMembers)||target.id===g.ownerId||(m.id!==g.ownerId&&target.roles.highest.position>=m.roles.highest.position)){command._pending.delete(token);return i.update({content:t("confirmationBlocked"),components:[]});}
 await i.update({content:t("confirmationProcessing"),components:[]});
 try{
  const warning=await memberData.addWarning(g.id,target.id,{reason:item.reason,moderatorId:m.id});
  const count=memberData.getWarnings(g.id,target.id).length;
  const text=mode==="discreto"?t("discreetSuccess"):t("warningSuccess");
  await i.channel.send({content:text+"\n"+t("total")+": **#"+count+"** · "+t("reason")+": **"+warning.reason+"**",reply:{messageReference:i.message.id},allowedMentions:{repliedUser:false,parse:[]}});
 }catch(e){console.error("[Advertência] Falha ao salvar registro:",e);await i.followUp({content:t("warningSaveError"),flags:MessageFlags.Ephemeral});}
 finally{command._pending.delete(token);}
}};