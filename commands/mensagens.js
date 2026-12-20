"use strict";

const { MessageFlags } = require("discord.js");
const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const messageCounter = require("../systems/message-counter");
const idioma = require("../systems/idioma");
const locale = require("../systems/idioma/locales/mensagens");

const COLOR = 0xD99AC2;
const number = (value, language) => Math.max(0, Number(value) || 0).toLocaleString(language || "pt-BR");

function periodLabel(stats) {
  const [year, month, day] = stats.today.split("-");
  const [weekYear, weekMonth, weekDay] = stats.weekStart.split("-");
  const [monthYear, monthMonth] = stats.monthStart.split("-");
  return { day: day + "/" + month + "/" + year, week: weekDay + "/" + weekMonth + "/" + weekYear, month: monthMonth + "/" + monthYear };
}
function text(language, key, variables = {}) {
  const table = locale[language] || locale["pt-BR"];
  const template = table[key] || locale["pt-BR"][key] || key;
  return String(template).replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : "");
}
async function showStats(source, targetUser) {
  const user = targetUser || source.user || source.author;
  const language = await idioma.getUserLanguage(user.id);
  if (!source.guild) return source.reply(source.editReply ? { content: text(language, "serverOnly"), flags: MessageFlags.Ephemeral } : { content: text(language, "serverOnly") });
  await source.deferReply?.();
  try {
    const member = await source.guild.members.fetch(user.id).catch(() => null);
    if (!member) {
      const content = text(language, "notFound");
      return source.editReply ? source.editReply({ content }) : source.reply(content);
    }
    const stats = await messageCounter.getStats(source.guild.id, user.id);
    const labels = periodLabel(stats);
    const embed = new EmbedBuilder()
      .setColor(COLOR)
      .setAuthor({ name: "Yukina · " + text(language, "title"), iconURL: user.displayAvatarURL({ size: 128 }) })
      .setTitle(text(language, "title"))
      .setDescription(text(language, "member", { mention: "<@" + user.id + ">" }))
      .addFields(
        { name: text(language, "today", { date: labels.day }), value: "**" + number(stats.day, language) + "** " + text(language, "messages"), inline: true },
        { name: text(language, "week"), value: "**" + number(stats.week, language) + "** " + text(language, "messages") + "\n" + text(language, "weekRange", { start: labels.week }), inline: true },
        { name: text(language, "month", { month: labels.month }), value: "**" + number(stats.month, language) + "** " + text(language, "messages"), inline: true },
        { name: text(language, "total"), value: "**" + number(stats.total, language) + "** " + text(language, "messages"), inline: false }
      )
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .setFooter({ text: text(language, "footer") })
      .setTimestamp();
    return source.editReply ? source.editReply({ embeds: [embed], allowedMentions: { parse: [] } }) : source.reply({ embeds: [embed], allowedMentions: { parse: [] } });
  } catch (error) {
    console.error("[Yukina mensagens] Falha ao consultar estatísticas:", error);
    const content = text(language, "error");
    return source.editReply ? source.editReply({ content }) : source.reply(content);
  }
}
module.exports = {
  data: new SlashCommandBuilder()
    .setName("mensagens").setDescription("Consulte a quantidade de mensagens de um membro do servidor.").setDMPermission(false)
    .addSubcommand(sub => sub.setName("servidor").setDescription("Veja as mensagens de um membro no servidor.")
      .addUserOption(option => option.setName("membro").setDescription("Membro que deseja consultar; vazio mostra suas próprias mensagens.").setRequired(false))),
  aliases: ["msg", "mensagem"],
  async execute(interaction) { return showStats(interaction, interaction.options.getUser("membro") || interaction.user); },
  async prefixExecute(message, args = []) {
    const mention = message.mentions.users.first();
    let target = mention || null;
    if (!target && args[0]) {
      const id = String(args[0]).replace(/[<@!>]/g, "");
      if (/^\d{17,20}$/.test(id)) target = await message.client.users.fetch(id).catch(() => null);
    }
    return showStats(message, target || message.author);
  }
};
