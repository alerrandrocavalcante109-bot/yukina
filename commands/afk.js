"use strict";
const { MessageFlags } = require("discord.js");
const fs = require("node:fs");
const path = require("node:path");
const { SlashCommandBuilder } = require("discord.js");
const storage = require("../system-storage").forSystem("afk-status");
const languageSystem = require("../systems/idioma");
const afkLocale = require("../systems/idioma/locales/afk");
function tr(language, key, variables) { return afkLocale.getMessage(language, key, variables); }
const DATA_FILE = path.join(process.cwd(), "data", "afk-status.json");

const AFK_DISCORD_LOCALES = {
  "pt-BR":"pt-BR","en-US":"en-US","es-ES":"es-ES","fr-FR":"fr","ja-JP":"ja","de-DE":"de","it-IT":"it","ko-KR":"ko","zh-CN":"zh-CN","zh-TW":"zh-TW","ru-RU":"ru","ar-SA":"ar","hi-IN":"hi","nl-NL":"nl","pl-PL":"pl","tr-TR":"tr","uk-UA":"uk","vi-VN":"vi","th-TH":"th","id-ID":"id","sv-SE":"sv-SE","da-DK":"da","fi-FI":"fi"
};
const AFK_DESCRIPTIONS = {
  "pt-BR":["Ative ou gerencie sua ausência.","Ative o estado de ausência.","Motivo da ausência (opcional)."],
  "en-US":["Activate or manage your away status.","Activate your away status.","Reason for your absence (optional)."],
  "es-ES":["Activa o administra tu estado de ausencia.","Activa el estado de ausencia.","Motivo de la ausencia (opcional)."],
  "fr-FR":["Activez ou gérez votre statut d’absence.","Activez le statut d’absence.","Motif de l’absence (facultatif)."],
  "ja-JP":["離席状態を有効化または管理します。","離席状態を有効にします。","不在の理由（任意）。"],
  "de-DE":["Aktiviere oder verwalte deinen Abwesenheitsstatus.","Aktiviere den Abwesenheitsstatus.","Grund für deine Abwesenheit (optional)."],
  "it-IT":["Attiva o gestisci il tuo stato di assenza.","Attiva lo stato di assenza.","Motivo dell’assenza (facoltativo)."],
  "ko-KR":["자리 비움 상태를 활성화하거나 관리합니다.","자리 비움 상태를 활성화합니다.","자리 비움 사유(선택 사항)."],
  "zh-CN":["启用或管理你的离开状态。","启用离开状态。","离开原因（可选）。"],
  "zh-TW":["啟用或管理你的離開狀態。","啟用離開狀態。","離開原因（選填）。"],
  "ru-RU":["Включите или настройте статус отсутствия.","Включить статус отсутствия.","Причина отсутствия (необязательно)."],
  "ar-SA":["فعّل حالة الغياب أو أدرها.","فعّل حالة الغياب.","سبب الغياب (اختياري)."],
  "hi-IN":["अपनी अनुपस्थिति स्थिति चालू या प्रबंधित करें।","अनुपस्थिति स्थिति चालू करें।","अनुपस्थिति का कारण (वैकल्पिक)।"],
  "nl-NL":["Activeer of beheer je afwezigheidsstatus.","Activeer je afwezigheidsstatus.","Reden van afwezigheid (optioneel)."],
  "pl-PL":["Włącz lub zarządzaj statusem nieobecności.","Włącz status nieobecności.","Powód nieobecności (opcjonalnie)."],
  "tr-TR":["Uzakta durumunu etkinleştir veya yönet.","Uzakta durumunu etkinleştir.","Uzakta olma nedeni (isteğe bağlı)."],
  "uk-UA":["Увімкніть або налаштуйте статус відсутності.","Увімкнути статус відсутності.","Причина відсутності (необов’язково)."],
  "vi-VN":["Bật hoặc quản lý trạng thái vắng mặt.","Bật trạng thái vắng mặt.","Lý do vắng mặt (không bắt buộc)."],
  "th-TH":["เปิดหรือจัดการสถานะไม่อยู่","เปิดสถานะไม่อยู่","เหตุผลที่ไม่อยู่ (ไม่บังคับ)"],
  "id-ID":["Aktifkan atau kelola status sedang pergi.","Aktifkan status sedang pergi.","Alasan ketidakhadiran (opsional)."],
  "sv-SE":["Aktivera eller hantera din frånvarostatus.","Aktivera frånvarostatus.","Orsak till frånvaron (valfritt)."],
  "da-DK":["Aktivér eller administrer din fraværsstatus.","Aktivér fraværsstatus.","Årsag til fraværet (valgfrit)."],
  "fi-FI":["Ota poissaolotila käyttöön tai hallitse sitä.","Ota poissaolotila käyttöön.","Poissaolon syy (valinnainen)."]
};
function afkDescriptionLocalizations(index) {
  return Object.fromEntries(Object.entries(AFK_DESCRIPTIONS).map(([language, values]) => [AFK_DISCORD_LOCALES[language], values[index]]).filter(([locale]) => Boolean(locale)));
}

const active = new Map();
const hooked = new WeakSet();
let localData;

function loadLocal() {
  if (localData) return localData;
  try { localData = JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); }
  catch { localData = {}; }
  if (!localData || typeof localData !== "object" || Array.isArray(localData)) localData = {};
  return localData;
}
function saveLocal() {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE + ".tmp", JSON.stringify(localData || {}, null, 2));
    fs.renameSync(DATA_FILE + ".tmp", DATA_FILE);
  } catch (error) { console.error("[AFK] Falha no fallback local:", error.message); }
}
function keyFor(guildId, userId) { return String(guildId) + ":" + String(userId); }
async function persist(guildId, userId, record) {
  const key = keyFor(guildId, userId);
  localData = loadLocal();
  if (record) localData[key] = record; else delete localData[key];
  saveLocal();
  try {
    if (record) await storage.set(guildId, "member", record, userId);
    else await storage.delete(guildId, "member", userId);
  } catch (error) { console.warn("[AFK] MongoDB indisponível; usando fallback local:", error.message); }
}
async function getStatus(guildId, userId) {
  const key = keyFor(guildId, userId);
  if (active.has(key)) return active.get(key);
  try {
    const record = await storage.get(guildId, "member", null, userId);
    if (record) { active.set(key, record); return record; }
  } catch {}
  const local = loadLocal()[key];
  if (local) { active.set(key, local); return local; }
  return null;
}
function statusText(user, record, language) {
  return [
    tr(language, "activeTitle"),
    tr(language, "userLabel") + " " + user.toString(),
    record.reason ? tr(language, "reasonLabel") + "\n### " + record.reason : "",
    tr(language, "instruction")
  ].filter(Boolean).join("\n");
}
function installHooks(client) {
  if (hooked.has(client)) return;
  hooked.add(client);
  client.on("messageCreate", async message => {
    if (!message.guild || message.author.bot) return;
    const own = await getStatus(message.guild.id, message.author.id);
    if (own) {
      active.delete(keyFor(message.guild.id, message.author.id));
      await persist(message.guild.id, message.author.id, null);
      const ownLanguage = await languageSystem.getUserLanguage(message.author.id);
      await message.reply({
        content: tr(ownLanguage, "welcomeTitle") + "\n" + tr(ownLanguage, "welcomeBody"),
        allowedMentions: { repliedUser: false }
      }).catch(() => {});
      for (const notice of (own.mentions || [])) {
        const channel = await message.guild.channels.fetch(notice.channelId).catch(() => null);
        if (channel && channel.isTextBased()) {
          const noticeLanguage = await languageSystem.getUserLanguage(notice.userId);
          await channel.send({
            content: tr(noticeLanguage, "returnedNotice", { mention: "<@" + notice.userId + ">", user: message.author.toString() }),
            allowedMentions: { users: [notice.userId] }
          }).catch(() => {});
        }
      }
    }
    const mentions = [...message.mentions.users.values()].filter(user => !user.bot && user.id !== message.author.id).slice(0, 3);
    for (const user of mentions) {
      const record = await getStatus(message.guild.id, user.id);
      if (!record) continue;
      const elapsed = Math.max(0, Date.now() - (record.startedAt || Date.now()));
      const hours = Math.floor(elapsed / 3600000);
      const days = Math.floor(elapsed / 86400000);
      const language = await languageSystem.getUserLanguage(user.id);
      const reason = record.reason ? "\n" + tr(language, "reasonLabel") + "\n### " + record.reason : "";
      await message.reply({
        content: tr(language, "awayNotice", {
          author: message.author.toString(), user: user.toString(), reason, hours, days
        }),
        allowedMentions: { repliedUser: false, parse: [] }
      }).catch(() => null);
      record.mentions = Array.isArray(record.mentions) ? record.mentions : [];
      if (!record.mentions.some(item => item.userId === message.author.id && item.channelId === message.channel.id)) {
        record.mentions.push({ userId: message.author.id, channelId: message.channel.id });
        await persist(message.guild.id, user.id, record);
      }
    }
  });
}
async function run(guild, user, reasonRaw, reply, client) {
  installHooks(client);
  const key = keyFor(guild.id, user.id);
  const existing = await getStatus(guild.id, user.id);
  const language = await languageSystem.getUserLanguage(user.id);
  if (existing) {
    active.delete(key);
    await persist(guild.id, user.id, null);
    return reply(tr(language, "welcomeTitle") + "\n" + tr(language, "welcomeManual"));
  }
  const record = {
    userId: user.id,
    username: user.username,
    reason: String(reasonRaw || "").trim().slice(0, 350),
    startedAt: Date.now(),
    mentions: []
  };
  active.set(key, record);
  await persist(guild.id, user.id, record);
  return reply(statusText(user, record, language));
}
module.exports = {
  data: new SlashCommandBuilder()
    .setName("ativar")
    .setDescription("Ative ou gerencie sua ausência.")
    .setDescriptionLocalizations(afkDescriptionLocalizations(0))
    .setDMPermission(false)
    .addSubcommand(sub => sub.setName("afk").setDescription("Ative o estado de ausência.").setDescriptionLocalizations(afkDescriptionLocalizations(1))
      .addStringOption(option => option.setName("motivo").setDescription("Motivo da ausência (opcional).").setDescriptionLocalizations(afkDescriptionLocalizations(2)).setRequired(false).setMaxLength(350))),
  name: "afk",
  aliases: ["ausente", "ausentar"],
  async execute(interaction) {
    if (!interaction.guild) {
      const language = await languageSystem.getUserLanguage(interaction.user.id);
      return interaction.reply({ content: tr(language, "serverOnly"), flags: MessageFlags.Ephemeral });
    }
    if (interaction.options.getSubcommand() !== "afk") return;
    await run(interaction.guild, interaction.user, interaction.options.getString("motivo"),
      text => interaction.reply({ content: text }), interaction.client);
  },
  async prefixExecute(message, args = [], client) {
    if (!message.guild) {
      const language = await languageSystem.getUserLanguage(message.author.id);
      return message.reply(tr(language, "serverOnly"));
    }
    const reason = args.join(" ").replace(/^motivo\s*:?\s*/i, "");
    await run(message.guild, message.author, reason, text => message.reply({ content: text, allowedMentions: { repliedUser: false } }), client || message.client);
  }
};
