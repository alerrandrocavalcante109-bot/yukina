"use strict";

const { MessageFlags } = require("discord.js");
const { ContextMenuCommandBuilder, ApplicationCommandType } = require("discord.js");
const translator = require("../systems/translator");
const languageSystem = require("../systems/idioma");

module.exports = {
  data: new ContextMenuCommandBuilder()
    .setName("Traduzir para português")
    .setType(ApplicationCommandType.Message),

  async execute(interaction) {
    const language = await languageSystem.getUserLanguage(interaction.user.id);
    const selectedMessage = interaction.targetMessage;
    const phrase = selectedMessage?.content?.trim();
    if (!phrase) {
      return interaction.reply({
        content: require("../systems/idioma/locales/traduzir-mensagem").getMessage(language, "empty"),
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.deferReply();
    try {
      const result = await translator.translateWithCredits(interaction.user.id, phrase);
      return interaction.editReply({
        embeds: [translator.buildTranslationEmbed(result, interaction.user, language)],
      });
    } catch (error) {
      console.error("[Yukina tradução por mensagem] Falha:", error?.message || error, error?.details ? "| Detalhes:" : "", error?.details || "");
      return interaction.editReply({ content: translator.errorMessage(error, language) });
    }
  },
};
