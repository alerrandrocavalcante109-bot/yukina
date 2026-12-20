"use strict";

const { MessageFlags } = require("discord.js");
const { SlashCommandBuilder } = require("discord.js");
const idioma = require("../systems/idioma");
const messages = require("../systems/idioma/locales/desejo");
const { runPlanCommand, weightedPick, randomInt } = require("../systems/plan-commands");

const BANDS = [
  { min: 100000, max: 250000, weight: 35 },
  { min: 250000, max: 500000, weight: 25 },
  { min: 500000, max: 1000000, weight: 18 },
  { min: 1000000, max: 2000000, weight: 12 },
  { min: 2000000, max: 5000000, weight: 7 },
  { min: 5000000, max: 10000000, weight: 3 },
];

const WISH_ITEMS = {
  moldura: ["Moldura Luar de Cristal", "Moldura Sakura Celeste", "Moldura Jardim Lunar"],
  enfeite: ["Lanterna da Raposa Branca", "Sino de Vento das Cerejeiras", "Amuleto da Lua Serena"],
  titulo: ["Guardião das Pétalas", "Herdeiro do Luar", "Viajante das Estrelas"],
  colecionavel: ["Omamori da Sorte", "Miniatura Kitsune Lunar", "Cristal do Santuário"],
};

function parseCap(value) {
  const raw = String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");
  const match = raw.match(/^(\d+(?:[.,]\d+)?)\s*([km])?$/);
  if (!match) return NaN;
  const number = Number(match[1].replace(",", "."));
  const multiplier = match[2] === "m" ? 1000000 : match[2] === "k" ? 1000 : 1;
  const result = number * multiplier;
  return Number.isSafeInteger(result) ? result : NaN;
}

function rollWish(cap) {
  const category = weightedPick([
    { type: "kz", weight: 85 },
    { type: "moldura", weight: 4 },
    { type: "enfeite", weight: 4 },
    { type: "titulo", weight: 3 },
    { type: "colecionavel", weight: 4 },
  ]);
  if (category.type !== "kz") {
    const pool = WISH_ITEMS[category.type];
    const name = pool[Math.floor(Math.random() * pool.length)];
    return {
      amount: 0,
      item: { type: category.type, name, rarity: "especial" },
      emoji: "🌠",
      color: 0xD9B7FF,
      message: null,
    };
  }
  const eligible = BANDS.filter(band => band.min <= cap);
  const selected = weightedPick(eligible);
  return {
    amount: randomInt(selected.min, Math.min(selected.max, cap)),
    emoji: "🌠",
    color: 0xD9B7FF,
    message: "Seu desejo foi atendido! A recompensa em KZ é aleatória e respeita o limite escolhido.",
  };
}

async function getLanguage(userId) {
  return idioma.getUserLanguage(userId);
}

function invalidCap(language, prefix = false) {
  const text = messages.getMessage(language, "invalidCap");
  return prefix ? text.replace("**100k**", "**Ydesejo 100k**").replace("**500k**", "**Ydesejo 500k**").replace("**1m**", "**Ydesejo 1m**").replace("**2,5m**", "**Ydesejo 2,5m**") : text;
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("desejo")
    .setDescription("[Infinity] Faça um desejo e receba uma recompensa aleatória.")
    .setDMPermission(false)
    .addStringOption(option => option
      .setName("limite")
      .setDescription("Teto máximo desejado de recompensa (não garante esse valor).")
      .setRequired(true)
      .setMaxLength(16)),
  aliases: ["desejo"],
  async execute(interaction) {
    const language = await getLanguage(interaction.user.id);
    const cap = parseCap(interaction.options.getString("limite", true));
    if (!Number.isInteger(cap) || cap < 100000 || cap > 10000000) {
      return interaction.reply({ content: invalidCap(language), flags: MessageFlags.Ephemeral });
    }
    const title = messages.getMessage(language, "title");
    const description = messages.getMessage(language, "description", { cap: cap.toLocaleString(language) });
    return runPlanCommand({
      interaction,
      command: "desejo",
      minimumPlan: "infinity",
      cooldownMs: 7 * 24 * 60 * 60 * 1000,
      title,
      description,
      descriptionVariables: { cap: cap.toLocaleString(language) },
      messages,
      language,
      rewardFactory: () => ({
        ...rollWish(cap),
        details: { selectedCap: cap },
      }),
    });
  },
  async prefixExecute(message, args = []) {
    const language = await getLanguage(message.author.id);
    const cap = parseCap(args[0]);
    if (!Number.isInteger(cap) || cap < 100000 || cap > 10000000) {
      return message.reply(invalidCap(language, true));
    }
    const fake = {
      inGuild: () => Boolean(message.guild),
      guild: message.guild,
      user: message.author,
      options: { getString: () => String(cap) },
      reply: payload => { const { flags, ephemeral, ...rest } = payload || {}; return message.channel.send(rest); },
      followUp: payload => { const { flags, ephemeral, ...rest } = payload || {}; return message.channel.send(rest); },
      deferred: false,
      replied: false,
    };
    return module.exports.execute(fake);
  },
};
