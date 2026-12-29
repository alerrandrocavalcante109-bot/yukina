"use strict";
const { MessageFlags } = require("discord.js");
const { PermissionFlagsBits } = require("discord.js");
const command = require("../../commands/banir-membro");
const MAX_TIMEOUT = 2147483647;
const languageSystem = require("../../systems/idioma");
const moderationLocale = require("../../systems/idioma/locales/moderation");
function scheduleUnban(guild, userId, durationMs) {
  if (!durationMs) return;
  const unbanAt = Date.now() + durationMs;
  const run = async () => {
    const remaining = unbanAt - Date.now();
    if (remaining > 0) {
      const timer = setTimeout(run, Math.min(remaining, MAX_TIMEOUT));
      timer.unref?.();
      return;
    }
    try {
      await guild.members.unban(userId, "Fim da duração de banimento temporário da Yukina");
      console.log("[Banir membro] Banimento temporário encerrado: " + userId + " no servidor " + guild.id);
    } catch (error) {
      if (error.code !== 10026) console.error("[Banir membro] Não consegui remover banimento temporário:", error.message);
    }
  };
  const timer = setTimeout(run, Math.min(durationMs, MAX_TIMEOUT));
  timer.unref?.();
}
module.exports = {
  customId: /^banir-membro:(confirmar|silencioso):([a-z0-9]+)$/i,
  async execute(interaction) {
    const match = interaction.customId.match(/^banir-membro:(confirmar|silencioso):([a-z0-9]+)$/i);
    const mode = match[1], token = match[2];
    const item = command._pending.get(token);
    const language = await languageSystem.getUserLanguage(interaction.user.id);
    const tr = key => moderationLocale.getMessage(language, key);
    if (!item) return interaction.update({ content: tr("modConfirmUsed"), components: [] });
    if (interaction.user.id !== item.moderatorId) return interaction.reply({ content: tr("modConfirmOwner"), flags: MessageFlags.Ephemeral });
    if (Date.now() - item.createdAt > 5 * 60 * 1000) {
      command._pending.delete(token);
      return interaction.update({ content: tr("modConfirmExpired"), components: [] });
    }
    const guild = await interaction.client.guilds.fetch(item.guildId).catch(() => null);
    const moderator = guild && await guild.members.fetch(item.moderatorId).catch(() => null);
    const botMember = guild && (guild.members.me || await guild.members.fetchMe().catch(() => null));
    if (!guild || !moderator || !moderator.permissions.has(PermissionFlagsBits.BanMembers) || !botMember?.permissions.has(PermissionFlagsBits.BanMembers)) {
      command._pending.delete(token);
      return interaction.update({ content: tr("modActionUnavailable"), components: [] });
    }
    const targetMember = await guild.members.fetch(item.targetId).catch(() => null);
    if (targetMember && (targetMember.id === guild.ownerId || (moderator.id !== guild.ownerId && targetMember.roles.highest.position >= moderator.roles.highest.position) || targetMember.roles.highest.position >= botMember.roles.highest.position)) {
      command._pending.delete(token);
      return interaction.update({ content: tr("modHierarchyBlocked"), components: [] });
    }
    await interaction.update({ content: tr("modProcessing"), components: [] });
    try {
      await guild.members.ban(item.targetId, { reason: (item.reason + " | Staff: " + moderator.user.tag + " (" + moderator.id + ")").slice(0, 500) });
      scheduleUnban(guild, item.targetId, item.durationMs);
      const resultMessage = moderationLocale.getMessage(language, mode === "silencioso" ? "banSilentResult" : "banPublicResult");
      await interaction.channel.send({
        content: resultMessage,
        reply: { messageReference: interaction.message.id },
        allowedMentions: { repliedUser: false, parse: [] }
      });
    } catch (error) {
      console.error("[Banir membro] Falha ao banir:", error);
      await interaction.followUp({ content: tr("modActionFailed"), flags: MessageFlags.Ephemeral });
    } finally {
      command._pending.delete(token);
    }
  }
};
