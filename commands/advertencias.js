"use strict";
const { MessageFlags } = require("discord.js");
const { SlashCommandBuilder } = require("discord.js");
const data = require("../member-data");
const idioma = require("../systems/idioma");
const LOCALES = require("../systems/idioma/locales/warnings");
const DESCRIPTION_LOCALIZATIONS = {"pt-BR":"Consultar o histórico de advertências.","en-US":"View the warning history.","es-ES":"Consultar el historial de advertencias.","fr":"Consulter l’historique des avertissements.","ja":"警告履歴を確認します。","de":"Verwarnungsverlauf anzeigen.","it":"Consulta la cronologia degli avvertimenti.","ko":"경고 기록을 확인합니다.","zh-CN":"查看警告记录。","zh-TW":"查看警告紀錄。","ru":"Просмотреть историю предупреждений.","ar":"عرض سجل التحذيرات.","hi":"चेतावनी इतिहास देखें।","nl":"Bekijk de waarschuwingsgeschiedenis.","pl":"Wyświetl historię ostrzeżeń.","tr":"Uyarı geçmişini görüntüle.","uk":"Переглянути історію попереджень.","vi":"Xem lịch sử cảnh cáo.","th":"ดูประวัติการเตือน","id":"Lihat riwayat peringatan.","sv-SE":"Visa varningshistoriken.","da":"Se advarselshistorikken.","fi":"Näytä varoitushistoria."};
const USER_LOCALIZATIONS = {"pt-BR":"Membro consultado","en-US":"Member to check","es-ES":"Miembro consultado","fr":"Membre concerné","ja":"確認するメンバー","de":"Zu prüfendes Mitglied","it":"Membro da consultare","ko":"조회할 멤버","zh-CN":"要查询的成员","zh-TW":"要查詢的成員","ru":"Участник для проверки","ar":"العضو المراد فحصه","hi":"जाँचने वाला सदस्य","nl":"Lid om te bekijken","pl":"Sprawdzany członek","tr":"Kontrolanacak üye","uk":"Учасник для перевірки","vi":"Thành viên cần xem","th":"สมาชิกที่ต้องการตรวจสอบ","id":"Anggota yang diperiksa","sv-SE":"Medlem att kontrollera","da":"Medlem, der skal undersøges","fi":"Tarkistettava jäsen"};
function discordLocalizations(values) { return Object.fromEntries(Object.entries(values).map(([locale, value]) => [locale, value])); }


function translator(language) {
  const locale = LOCALES[language] || LOCALES["pt-BR"];
  return (key, variables = {}) => String(locale[key] || LOCALES["pt-BR"][key] || key)
    .replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) =>
      Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : ""
    );
}
function render(guildId, user, t, language) {
  const list = data.getWarnings(guildId, user.id);
  if (!list.length) return t("noWarnings", { user: user.tag });
  const rows = list.slice(0, 10).map((w, i) => {
    const date = new Date(w.createdAt);
    const when = Number.isNaN(date.getTime()) ? t("unavailableDate") : date.toLocaleString(language, { dateStyle: "short", timeStyle: "short", timeZone: "America/Recife" });
    return "**#" + (list.length - i) + "** · " + when + "\n" + t("reason") + ": " + w.reason + "\n" + t("moderator") + ": <@" + w.moderatorId + ">";
  });
  return t("title") + "\n" + t("member") + ": " + user.tag + "\n" + t("total") + ": **" + list.length + "**\n\n" + rows.join("\n\n") + (list.length > 10 ? "\n\n*" + t("showingRecent") + "*" : "");
}
module.exports = {
 data: new SlashCommandBuilder().setName("advertencias").setDescription("Consultar o histórico de advertências.").setDescriptionLocalizations(discordLocalizations(DESCRIPTION_LOCALIZATIONS)).setDMPermission(false).addUserOption(o => o.setName("usuario").setDescription("Membro consultado").setDescriptionLocalizations(discordLocalizations(USER_LOCALIZATIONS)).setRequired(true)),
 aliases: ["warnings", "warns", "advertencia", "advertências", "avisos", "警告履歴", "advertencias"],
 async execute(i) {
   const language = await idioma.getUserLanguage(i.user.id), t = translator(language);
   const user = i.options.getUser("usuario", true);
   return i.reply({ content: render(i.guildId, user, t, language), allowedMentions: { parse: [] }, flags: MessageFlags.Ephemeral });
 },
 async prefixExecute(m) {
   const language = await idioma.getUserLanguage(m.author.id), t = translator(language);
   const user = m.mentions.users.first();
   if (!user) return m.reply(t("usage"));
   return m.reply({ content: render(m.guild.id, user, t, language), allowedMentions: { parse: [] } });
 }
};
