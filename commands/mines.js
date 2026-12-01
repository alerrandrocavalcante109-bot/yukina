"use strict";

const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const mines = require("../systems/mines");
const { getUserLanguage } = require("../systems/idioma");
const { getMessage } = require("../systems/idioma/locales/mines");

async function startFromCommand({ client, guild, channel, user, betInput, bombs, send }) {
  try {
    const result = await mines.startGame({ client, guild, channel, user, betInput, bombs, send, language: await getUserLanguage(user.id) });
    if (!result.ok) return send({ content: result.message, flags: MessageFlags.Ephemeral });
    return result.message;
  } catch (error) {
    console.error("[Yukina Mines] Falha ao iniciar partida:", error);
    return send({
      content: getMessage(await getUserLanguage(user.id), "startError"),
      flags: MessageFlags.Ephemeral,
    });
  }
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("iniciar")
    .setDescription("[jogos] Inicie um jogo.")
    .setDMPermission(false)
    .addSubcommand(subcommand => subcommand
      .setName("minas")
      .setDescription("Explore as Cavernas de Kizunas.")
      .addStringOption(option => option
        .setName("valor")
        .setDescription("Aposta em KZ: valor, all (todo o saldo) ou half (metade).")
        .setRequired(true)
        .setMaxLength(24))
      .addIntegerOption(option => option
        .setName("bombas")
        .setDescription("Quantidade de bombas no tabuleiro.")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(16)))
    .addSubcommand(s => s.setName("blackjack").setDescription("Jogue Blackjack contra a banca da Yukina.").addStringOption(o => o.setName("valor").setDescription("Aposta em KZ, como 100, 10k ou 1m.").setRequired(true).setMaxLength(24))),

  name: "mines",
  aliases: ["mines"],

  async execute(interaction) {
    if (interaction.options.getSubcommand() === "blackjack") {
      const bj = require("../systems/blackjack");
      const result = await bj.startGame({client:interaction.client,guild:interaction.guild,channel:interaction.channel,user:interaction.user,betInput:interaction.options.getString("valor",true,"blackjack"),send:async p=>{if(interaction.replied||interaction.deferred)return interaction.followUp(p);await interaction.reply(p);return interaction.fetchReply();}});
      if (!result.ok) { const p={content:result.message,flags:MessageFlags.Ephemeral}; if(interaction.replied||interaction.deferred)return interaction.followUp(p); return interaction.reply(p); }
      return result.message;
    }
    return startFromCommand({
      client: interaction.client,
      guild: interaction.guild,
      channel: interaction.channel,
      user: interaction.user,
      betInput: interaction.options.getString("valor", true, "minas"),
      bombs: interaction.options.getInteger("bombas", true, "minas"),
      send: async payload => {
        if (interaction.replied || interaction.deferred) {
          return interaction.followUp(payload);
        }
        await interaction.reply(payload);
        return interaction.fetchReply();
      },
    });
  },

  async prefixExecute(message, args = []) {
    return startFromCommand({
      client: message.client,
      guild: message.guild,
      channel: message.channel,
      user: message.author,
      betInput: args[0],
      bombs: args.length === 2 ? Number(args[1]) : NaN,
      send: payload => {
        if ((Number(payload.flags) & MessageFlags.Ephemeral) === MessageFlags.Ephemeral) {
          return message.reply(payload.content);
        }
        return message.channel.send(payload);
      },
    });
  },
};
