"use strict";
const { MessageFlags } = require("discord.js");
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require("discord.js");
const idioma = require("../systems/idioma");
const LOCALES = require("../systems/idioma/locales/warnings");
const pending = new Map();
const DISCORD_LOCALES = {"pt-BR":"pt-BR","en-US":"en-US","es-ES":"es-ES","fr":"fr","ja":"ja","de":"de","it":"it","ko":"ko","zh-CN":"zh-CN","zh-TW":"zh-TW","ru":"ru","ar":"ar","hi":"hi","nl":"nl","pl":"pl","tr":"tr","uk":"uk","vi":"vi","th":"th","id":"id","sv-SE":"sv-SE","da":"da","fi":"fi"};
const localize = values => Object.fromEntries(Object.entries(values).map(([locale,value])=>[DISCORD_LOCALES[locale],value]));
const ROOT_DESC = {"pt-BR":"Sistema de advertências da Yukina.","en-US":"Yukina warning system.","es-ES":"Sistema de advertencias de Yukina.","fr":"Système d’avertissements de Yukina.","ja":"Yukinaの警告システム。","de":"Yukinas Verwarnungssystem.","it":"Sistema di avvertimenti di Yukina.","ko":"Yukina 경고 시스템입니다.","zh-CN":"Yukina 警告系统。","zh-TW":"Yukina 警告系統。","ru":"Система предупреждений Yukina.","ar":"نظام تحذيرات Yukina.","hi":"Yukina चेतावनी प्रणाली।","nl":"Yukina-waarschuwingssysteem.","pl":"System ostrzeżeń Yukiny.","tr":"Yukina uyarı sistemi.","uk":"Система попереджень Yukina.","vi":"Hệ thống cảnh cáo Yukina.","th":"ระบบคำเตือนของ Yukina","id":"Sistem peringatan Yukina.","sv-SE":"Yukinas varningssystem.","da":"Yukinas advarselssystem.","fi":"Yukinan varoitusjärjestelmä."};
const SUB_DESC = {"pt-BR":"Advertir um membro","en-US":"Warn a member","es-ES":"Advertir a un miembro","fr":"Avertir un membre","ja":"メンバーに警告する","de":"Ein Mitglied verwarnen","it":"Avverti un membro","ko":"멤버에게 경고하기","zh-CN":"警告一名成员","zh-TW":"警告一名成員","ru":"Предупредить участника","ar":"تحذير عضو","hi":"किसी सदस्य को चेतावनी दें","nl":"Een lid waarschuwen","pl":"Ostrzeż członka","tr":"Bir üyeyi uyar","uk":"Попередити учасника","vi":"Cảnh cáo một thành viên","th":"เตือนสมาชิก","id":"Peringatkan anggota","sv-SE":"Varna en medlem","da":"Advar et medlem","fi":"Varoita jäsentä"};
const USER_DESC = {"pt-BR":"Membro que receberá a advertência","en-US":"Member to be warned","es-ES":"Miembro que recibirá la advertencia","fr":"Membre qui recevra l’avertissement","ja":"警告を受けるメンバー","de":"Mitglied, das verwarnt wird","it":"Membro che riceverà l’avvertimento","ko":"경고를 받을 멤버","zh-CN":"将收到警告的成员","zh-TW":"將收到警告的成員","ru":"Участник, который получит предупреждение","ar":"العضو الذي سيتلقى التحذير","hi":"चेतावनी पाने वाला सदस्य","nl":"Lid dat de waarschuwing ontvangt","pl":"Członek, który otrzyma ostrzeżenie","tr":"Uyarı alacak üye","uk":"Учасник, який отримає попередження","vi":"Thành viên sẽ nhận cảnh cáo","th":"สมาชิกที่จะได้รับคำเตือน","id":"Anggota yang akan menerima peringatan","sv-SE":"Medlem som får varningen","da":"Medlem, der modtager advarslen","fi":"Jäsen, joka saa varoituksen"};
const REASON_DESC = {"pt-BR":"Motivo obrigatório","en-US":"Required reason","es-ES":"Motivo obligatorio","fr":"Motif obligatoire","ja":"必須の理由","de":"Erforderlicher Grund","it":"Motivo obbligatorio","ko":"필수 사유","zh-CN":"必填原因","zh-TW":"必填原因","ru":"Обязательная причина","ar":"السبب مطلوب","hi":"अनिवार्य कारण","nl":"Verplichte reden","pl":"Wymagany powód","tr":"Zorunlu neden","uk":"Обов’язкова причина","vi":"Lý do bắt buộc","th":"เหตุผลที่จำเป็น","id":"Alasan wajib","sv-SE":"Obligatorisk orsak","da":"Obligatorisk årsag","fi":"Pakollinen syy"};
function translator(language) {
  const locale = LOCALES[language] || LOCALES["pt-BR"];
  return (key, variables = {}) => String(locale[key] || LOCALES["pt-BR"][key] || key)
    .replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) =>
      Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : ""
    );
}
async function request({guild, moderator, targetId, reason, reply, language}) {
 const t = translator(language);
 if (!guild) return reply({content:t("serverOnly"),flags: MessageFlags.Ephemeral});
 if (!reason || !String(reason).trim()) return reply({content:t("requiredReason"),flags: MessageFlags.Ephemeral});
 if (!moderator.permissions.has(PermissionFlagsBits.ModerateMembers)) return reply({content:t("permission"),flags: MessageFlags.Ephemeral});
 if (targetId===moderator.id || targetId===guild.client.user.id) return reply({content:t("selfTarget"),flags: MessageFlags.Ephemeral});
 const target=await guild.members.fetch(targetId).catch(()=>null);
 if (!target) return reply({content:t("notMember"),flags: MessageFlags.Ephemeral});
 if (target.id===guild.ownerId || (moderator.id!==guild.ownerId && target.roles.highest.position>=moderator.roles.highest.position)) return reply({content:t("hierarchy"),flags: MessageFlags.Ephemeral});
 const safe=String(reason).trim().slice(0,400), token=Date.now().toString(36)+Math.random().toString(36).slice(2,7);
 pending.set(token,{guildId:guild.id,moderatorId:moderator.id,targetId,reason:safe,createdAt:Date.now()});
 const timer=setTimeout(()=>pending.delete(token),300000); timer.unref?.();
 const row=new ActionRowBuilder().addComponents(
   new ButtonBuilder().setCustomId("advertencia-membro:confirmar:"+token).setLabel(t("warnButton")).setStyle(ButtonStyle.Danger),
   new ButtonBuilder().setCustomId("advertencia-membro:discreto:"+token).setLabel(t("discreetButton")).setStyle(ButtonStyle.Secondary)
 );
 return reply({content:t("requestTitle")+"\n"+t("guidance")+"\n\n"+t("ask",{moderator:moderator.id,target:targetId})+"\n"+t("reason")+": **"+safe+"**\n"+t("community")+"\n\n"+t("acceptTime"),components:[row],allowedMentions:{users:[moderator.id,targetId],parse:[]}});
}
module.exports={
 data:new SlashCommandBuilder().setName("advertir").setDescription("Sistema de advertências da Yukina.").setDescriptionLocalizations(localize(ROOT_DESC)).setDMPermission(false).addSubcommand(s=>s.setName("membro").setDescription("Advertir um membro").setDescriptionLocalizations(localize(SUB_DESC)).addUserOption(o=>o.setName("usuario").setDescription("Membro que receberá a advertência").setDescriptionLocalizations(localize(USER_DESC)).setRequired(true)).addStringOption(o=>o.setName("motivo").setDescription("Motivo obrigatório").setDescriptionLocalizations(localize(REASON_DESC)).setRequired(true).setMaxLength(400))),
 aliases:["warn","warning","advertencia","advertência","warnmember","警告","注意","avertir","avertissement"],
 async execute(i){ const language=await idioma.getUserLanguage(i.user.id); return request({guild:i.guild,moderator:i.member,targetId:i.options.getUser("usuario",true).id,reason:i.options.getString("motivo",true),reply:p=>i.reply(p),language}); },
 async prefixExecute(m){
   const language=await idioma.getUserLanguage(m.author.id), t=translator(language);
   const u=m.mentions.users.first();
   if(!u)return m.reply(t("prefixUsage"));
   const reason=m.content.replace(/^\s*[Yy](?:advertir|advertencia|advertência|warn|warning)\b/i,"").replace(new RegExp("<@!?"+u.id+">"),"").trim();
   if(!reason)return m.reply(t("prefixReason"));
   return request({guild:m.guild,moderator:m.member,targetId:u.id,reason,reply:({flags,...p})=>m.reply(p),language});
 },
 _pending:pending
};
