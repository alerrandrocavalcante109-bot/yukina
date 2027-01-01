"use strict";

const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  MessageFlags
} = require("discord.js");

const MIN_MESSAGES = 2;
const MAX_MESSAGES = 100;
const languageSystem = require("../systems/idioma");
const moderationLocale = require("../systems/idioma/locales/moderation");
const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;
const CONFIRMATION_DELETE_MS = 6000;

function isAdministrator(member) {
  return Boolean(member?.permissions?.has(PermissionFlagsBits.Administrator));
}

async function canBotManageMessages(guild, channel) {
  const botMember = guild.members.me || await guild.members.fetchMe().catch(() => null);
  return Boolean(botMember?.permissionsIn(channel).has(PermissionFlagsBits.ManageMessages));
}

async function sendTemporaryReply(reply, content) {
  const sent = await reply(content);
  if (sent && typeof sent.delete === "function") {
    const timer = setTimeout(() => sent.delete().catch(() => {}), CONFIRMATION_DELETE_MS);
    timer.unref?.();
  }
  return sent;
}

async function clearMessages({ guild, channel, member, amount, invocationMessageId = null, userId, reply }) {
  const language = await languageSystem.getUserLanguage(userId || member?.id);
  const t = (key, variables) => moderationLocale.getMessage(language, key, variables);
  if (!isAdministrator(member)) return sendTemporaryReply(reply, t("adminPermission"));
  if (!Number.isInteger(amount) || amount < MIN_MESSAGES || amount > MAX_MESSAGES) return sendTemporaryReply(reply, t("clearAmountInvalid"));
  if (!await canBotManageMessages(guild, channel)) return sendTemporaryReply(reply, t("clearBotPermission"));

  try {
    let fetched = await channel.messages.fetch({ limit: amount });
    if (invocationMessageId && fetched.has(invocationMessageId)) {
      const oldest = fetched.last();
      if (oldest) {
        const extra = await channel.messages.fetch({ limit: 1, before: oldest.id });
        fetched = fetched.concat(extra);
      }
    }
    const cutoff = Date.now() - MAX_AGE_MS;
    const expired = fetched.filter(message => message.id !== invocationMessageId && message.createdTimestamp < cutoff);
    const eligible = fetched.filter(message => message.id !== invocationMessageId && message.createdTimestamp >= cutoff).first(amount);
    if (eligible.length < MIN_MESSAGES) return sendTemporaryReply(reply, t("clearTooFew"));
    const deleted = await channel.bulkDelete(eligible, true);
    if (deleted.size < MIN_MESSAGES) return sendTemporaryReply(reply, t("clearTooFewDeleted"));
    if (expired.length > 0) return sendTemporaryReply(reply, t("clearExpired"));
    return sendTemporaryReply(reply, t("clearSuccess", { count: deleted.size }));
  } catch (error) {
    console.error("[Yukina limpar] Falha ao apagar mensagens:", error);
    return sendTemporaryReply(reply, t("clearFailed"));
  }
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("limpar")
    .setDescription("Limpar mensagens do chat.")
    .setDescriptionLocalizations({
      "en-US": "Clear chat messages.", "es-ES": "Limpiar mensajes del chat.", "fr": "Effacer les messages du salon.",
      "ja": "チャットのメッセージを削除します。", "de": "Chatnachrichten löschen.", "it": "Elimina i messaggi della chat.",
      "ko": "채팅 메시지를 삭제합니다.", "zh-CN": "清理聊天消息。", "zh-TW": "清除聊天訊息。",
      "ru": "Очистить сообщения чата。", "ar": "مسح رسائل الدردشة.", "hi": "चैट संदेश साफ़ करें।",
      "nl": "Chatberichten wissen.", "pl": "Wyczyść wiadomości czatu.", "tr": "Sohbet mesajlarını temizle.",
      "uk": "Очистити повідомлення чату.", "vi": "Xóa tin nhắn trò chuyện.", "th": "ล้างข้อความแชต",
      "id": "Bersihkan pesan obrolan.", "sv-SE": "Rensa chattmeddelanden.", "da": "Ryd chatbeskeder.",
      "fi": "Tyhjennä keskustelun viestit."
    })
    .setDMPermission(false)
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
    .addSubcommand(subcommand => subcommand
      .setName("chat")
      .setDescription("Apagar de 2 a 100 mensagens recentes deste canal.")
      .setDescriptionLocalizations({
        "en-US": "Delete 2 to 100 recent messages from this channel.", "es-ES": "Eliminar de 2 a 100 mensajes recientes de este canal.",
        "fr": "Supprimer de 2 à 100 messages récents de ce salon.", "ja": "このチャンネルの最近のメッセージを2～100件削除します。",
        "de": "2 bis 100 aktuelle Nachrichten aus diesem Kanal löschen.", "it": "Elimina da 2 a 100 messaggi recenti da questo canale.",
        "ko": "이 채널의 최근 메시지 2~100개를 삭제합니다.", "zh-CN": "删除此频道中最近的 2 至 100 条消息。",
        "zh-TW": "刪除此頻道最近的 2 至 100 則訊息。", "ru": "Удалить от 2 до 100 недавних сообщений в этом канале。",
        "ar": "احذف من 2 إلى 100 رسالة حديثة من هذه القناة.", "hi": "इस चैनल के 2 से 100 हाल के संदेश हटाएँ।",
        "nl": "Verwijder 2 tot 100 recente berichten uit dit kanaal.", "pl": "Usuń od 2 do 100 ostatnich wiadomości z tego kanału.",
        "tr": "Bu kanaldaki 2 ila 100 son mesajı sil.", "uk": "Видалити від 2 до 100 недавніх повідомлень у цьому каналі.",
        "vi": "Xóa từ 2 đến 100 tin nhắn gần đây trong kênh này.", "th": "ลบข้อความล่าสุด 2 ถึง 100 ข้อความจากช่องนี้",
        "id": "Hapus 2 hingga 100 pesan terbaru dari kanal ini.", "sv-SE": "Ta bort 2 till 100 senaste meddelanden från kanalen.",
        "da": "Slet 2 til 100 seneste beskeder fra denne kanal.", "fi": "Poista 2–100 viimeisintä viestiä tältä kanavalta."
      })
      .addIntegerOption(option => option
        .setName("quantidade")
        .setDescription("Quantidade de mensagens que deseja apagar.")
        .setDescriptionLocalizations({
          "en-US": "Number of messages to delete.", "es-ES": "Cantidad de mensajes que deseas eliminar.",
          "fr": "Nombre de messages à supprimer.", "ja": "削除するメッセージ数。",
          "de": "Anzahl der zu löschenden Nachrichten.", "it": "Numero di messaggi da eliminare.",
          "ko": "삭제할 메시지 수입니다.", "zh-CN": "要删除的消息数量。", "zh-TW": "要刪除的訊息數量。",
          "ru": "Количество сообщений для удаления。", "ar": "عدد الرسائل المراد حذفها.", "hi": "हटाए जाने वाले संदेशों की संख्या।",
          "nl": "Aantal berichten dat je wilt verwijderen.", "pl": "Liczba wiadomości do usunięcia.",
          "tr": "Silmek istediğin mesaj sayısı.", "uk": "Кількість повідомлень для видалення.",
          "vi": "Số tin nhắn cần xóa.", "th": "จำนวนข้อความที่ต้องการลบ",
          "id": "Jumlah pesan yang ingin dihapus.", "sv-SE": "Antal meddelanden som ska tas bort.",
          "da": "Antal beskeder, der skal slettes.", "fi": "Poistettavien viestien määrä."
        })
        .setMinValue(MIN_MESSAGES)
        .setMaxValue(MAX_MESSAGES)
        .setRequired(true))),

  aliases: ["clear", "limpar", "deletar"],

  async execute(interaction) {
    if (!interaction.inGuild()) {
      return interaction.reply({
        content: moderationLocale.getMessage(await languageSystem.getUserLanguage(interaction.user.id), "serverOnly"),
        flags: MessageFlags.Ephemeral
      });
    }
    return clearMessages({
      guild: interaction.guild, channel: interaction.channel, member: interaction.member,
      amount: interaction.options.getInteger("quantidade", true), userId: interaction.user.id,
      reply: async content => {
        await interaction.reply({ content, flags: MessageFlags.Ephemeral });
        const timer = setTimeout(() => interaction.deleteReply().catch(() => {}), CONFIRMATION_DELETE_MS);
        timer.unref?.();
        return null;
      }
    });
  },

  async prefixExecute(message, args = []) {
    if (!message.guild) {
      const language = await languageSystem.getUserLanguage(message.author.id);
      return message.reply(moderationLocale.getMessage(language, "serverOnly"));
    }
    const values = args[0]?.toLowerCase() === "chat" ? args.slice(1) : args;
    const amount = values.length === 1 ? Number(values[0]) : NaN;
    return clearMessages({
      guild: message.guild, channel: message.channel, member: message.member, amount,
      userId: message.author.id, invocationMessageId: message.id, reply: content => message.reply(content)
    });
  }
};
