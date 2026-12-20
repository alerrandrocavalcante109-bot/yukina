const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
  AttachmentBuilder,
  MessageFlags,
} = require("discord.js");

const { getUserLanguage } = require("../systems/idioma");
const { getMessage } = require("../systems/idioma/locales/say");

const YUKINA_BLUE = 0xA7D8F0;

function yukinaEmbed(text) {
  return new EmbedBuilder()
    .setColor(YUKINA_BLUE)
    .setTitle("💬 Mensagem")
    .setDescription(text)
    .setFooter({ text: "Yukina · Cuidando deste cantinho" })
    .setTimestamp();
}

function cleanMessage(value) {
  return String(value || "").trim();
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("say")
    .setDescription("Faz a Yukina enviar uma mensagem.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addStringOption(option =>
      option
        .setName("mensagem")
        .setDescription("Texto que a Yukina vai enviar.")
        .setMinLength(1)
        .setMaxLength(6000)
        .setRequired(false)
    )
    .addAttachmentOption(option =>
      option
        .setName("arquivo")
        .setDescription("Arquivo .txt para enviar textos muito longos.")
        .setRequired(false)
    )
    .addBooleanOption(option =>
      option
        .setName("embed")
        .setDescription("Enviar a mensagem em um embed azul-claro.")
        .setRequired(false)
    ),

  async execute(interaction) {
    const language = await getUserLanguage(interaction.user.id);
    const messages = Object.fromEntries(["title","footer","serverOnly","permission","input","fileType","fileSize","emptyFile","fileSent","embedLimited","embedSent","textSent","sendFailed","prefixUsage"].map(key => [key, getMessage(language, key)]));
    if (!interaction.inGuild() || !interaction.channel || !interaction.channel.isTextBased()) {
      return interaction.reply({
        content: messages.serverOnly,
        flags: MessageFlags.Ephemeral,
      });
    }

    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageMessages) &&
        !interaction.memberPermissions?.has(PermissionFlagsBits.Administrator)) {
      return interaction.reply({
        content: messages.permission,
        flags: MessageFlags.Ephemeral,
      });
    }

    const text = cleanMessage(interaction.options.getString("mensagem") || "");
    const file = interaction.options.getAttachment("arquivo");
    const useEmbed = interaction.options.getBoolean("embed") ?? false;
    if ((!text && !file) || (text && file)) {
      return interaction.reply({
        content: messages.input,
        flags: MessageFlags.Ephemeral,
      });
    }

    try {
      if (file) {
        if (!file.name.toLowerCase().endsWith(".txt")) {
          return interaction.reply({ content: messages.fileType, flags: MessageFlags.Ephemeral });
        }
        if (file.size > 10 * 1024 * 1024) {
          return interaction.reply({ content: messages.fileSize, flags: MessageFlags.Ephemeral });
        }
        await interaction.deferReply({ flags: MessageFlags.Ephemeral });
        const response = await fetch(file.url, { signal: AbortSignal.timeout(30000) });
        if (!response.ok) throw new Error("Falha ao baixar o arquivo: HTTP " + response.status);
        const buffer = Buffer.from(await response.arrayBuffer());
        if (buffer.length === 0) return interaction.editReply(messages.emptyFile);
        if (buffer.length > 10 * 1024 * 1024) return interaction.editReply(messages.fileSize);
        await interaction.channel.send({ files: [new AttachmentBuilder(buffer, { name: file.name })], allowedMentions: { parse: [] } });
        return interaction.editReply(getMessage(language, "fileSent", { bytes: buffer.length.toLocaleString(language) }));
      }

      if (useEmbed) {
        await interaction.channel.send({ embeds: [yukinaEmbed(text.slice(0, 4096), messages)], allowedMentions: { parse: [] } });
      } else {
        for (let offset = 0; offset < text.length; offset += 2000) {
          await interaction.channel.send({ content: text.slice(offset, offset + 2000), allowedMentions: { parse: [] } });
        }
      }
      return interaction.reply({
        content: useEmbed && text.length > 4096
          ? "❄️ Embed enviado; o texto foi limitado a 4.096 caracteres pelo limite do Discord."
          : useEmbed ? "❄️ Mensagem enviada em embed!" : "🌙 Mensagem enviada em texto!",
        flags: MessageFlags.Ephemeral,
      });
    } catch (error) {
      console.error("[Yukina /say]", error);
      if (interaction.replied || interaction.deferred) {
        return interaction.followUp({ content: messages.sendFailed, flags: MessageFlags.Ephemeral }).catch(() => {});
      }
      return interaction.reply({
        content: "💧 Não consegui enviar. Confira minhas permissões de enviar mensagens e incorporar links.",
        flags: MessageFlags.Ephemeral,
      });
    }
  },

  async prefixExecute(message, args = []) {
    const language = await getUserLanguage(message.author.id);
    const messages = Object.fromEntries(["title","footer","serverOnly","permission","input","fileType","fileSize","emptyFile","fileSent","embedLimited","embedSent","textSent","sendFailed","prefixUsage"].map(key => [key, getMessage(language, key)]));
    if (!message.guild || !message.channel) {
      return message.reply(messages.serverOnly);
    }

    if (!message.member?.permissions?.has(PermissionFlagsBits.ManageMessages) &&
        !message.member?.permissions?.has(PermissionFlagsBits.Administrator)) {
      return message.reply(messages.permission);
    }

    const first = String(args[0] || "").toLowerCase();
    const useEmbed = first === "embed";
    const text = cleanMessage((useEmbed ? args.slice(1) : args).join(" "));
    if (!text) {
      return message.reply(messages.prefixUsage);
    }

    try {
      await message.channel.send(
        useEmbed
          ? { embeds: [yukinaEmbed(text, messages)], allowedMentions: { parse: [] } }
          : { content: text, allowedMentions: { parse: [] } }
      );
      await message.delete().catch(() => {});
    } catch (error) {
      console.error("[Yukina Ysay]", error);
      await message.channel.send(messages.sendFailed).catch(() => {});
    }
  },
};
