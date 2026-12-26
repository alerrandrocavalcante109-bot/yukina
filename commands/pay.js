"use strict";

const {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
} = require("discord.js");
const { MongoClient } = require("mongodb");
const crypto = require("node:crypto");
const { getUserLanguage } = require("../systems/idioma");
const { getMessage } = require("../systems/idioma/locales/pay");
function localized(language, key, vars = {}) { return getMessage(language, key, vars); }

const MONGODB_URI = (process.env.MONGODB_URI || "").trim();
const MONGODB_DB = (process.env.MONGODB_DB || "yukina").trim();
const DEFAULT_PROPOSAL_MS = 6 * 60 * 1000;
let mongoClient = null;
let proposals = null;
let balances = null;

const PHRASE = "Uma nova troca foi proposta! Que este acordo seja marcado pela confiança e pelo respeito.";

const PAY_SLASH_DESCRIPTIONS={"pt-BR":["Comandos relacionados às Kizunas.","Transfira Kizunas para outro membro.","Pessoa que receberá as Kizunas.","Quantidade de Kizunas (ex: 1500, 1.5k, 2m, all ou half).","Registrar sua aceitação automaticamente?","Prazo para aceitar (ex: 30s, 5m, 1h ou 1d)."],"en-US":["Commands related to Kizunas.","Transfer Kizunas to another member.","Person who will receive the Kizunas.","Kizuna amount (e.g. 1500, 1.5k, 2m, all or half).","Register your acceptance automatically?","Time limit to accept (e.g. 30s, 5m, 1h or 1d)."],"es-ES":["Comandos relacionados con las Kizunas.","Transfiere Kizunas a otro miembro.","Persona que recibirá las Kizunas.","Cantidad de Kizunas (p. ej., 1500, 1.5k, 2m, all o half).","¿Registrar tu aceptación automáticamente?","Plazo para aceptar (p. ej., 30s, 5m, 1h o 1d)."],"fr-FR":["Commandes liées aux Kizunas.","Transférez des Kizunas à un autre membre.","Personne qui recevra les Kizunas.","Quantité de Kizunas (ex. : 1500, 1.5k, 2m, all ou half).","Enregistrer automatiquement votre acceptation ?","Délai pour accepter (ex. : 30s, 5m, 1h ou 1d)."],"ja-JP":["キズナ関連のコマンド。","他のメンバーにキズナを送金します。","キズナを受け取るメンバー。","送金するキズナの量（例：1500、1.5k、2m、all、half）。","自分の承認を自動登録しますか？","承認期限（例：30s、5m、1h、1d）。"],"de-DE":["Befehle rund um Kizunas.","Überweise Kizunas an ein anderes Mitglied.","Person, die die Kizunas erhält.","Kizuna-Betrag (z. B. 1500, 1.5k, 2m, all oder half).","Deine Zustimmung automatisch registrieren?","Frist zur Zustimmung (z. B. 30s, 5m, 1h oder 1d)."],"it-IT":["Comandi relativi alle Kizunas.","Trasferisci Kizunas a un altro membro.","Persona che riceverà le Kizunas.","Quantità di Kizunas (es. 1500, 1.5k, 2m, all o half).","Registrare automaticamente la tua accettazione?","Tempo per accettare (es. 30s, 5m, 1h o 1d)."],"ko-KR":["키즈나 관련 명령어입니다.","다른 멤버에게 키즈나를 송금합니다.","키즈나를 받을 사람입니다.","키즈나 수량(예: 1500, 1.5k, 2m, all 또는 half).","수락을 자동으로 등록할까요?","수락 제한 시간(예: 30s, 5m, 1h 또는 1d)."],"zh-CN":["与绊币相关的命令。","向其他成员转账绊币。","接收绊币的成员。","绊币数量（例如：1500、1.5k、2m、all 或 half）。","是否自动记录你的接受？","接受期限（例如：30s、5m、1h 或 1d）。"],"zh-TW":["與羈絆幣相關的指令。","向其他成員轉帳羈絆幣。","接收羈絆幣的成員。","羈絆幣數量（例如：1500、1.5k、2m、all 或 half）。","是否自動記錄你的接受？","接受期限（例如：30s、5m、1h 或 1d）。"],"ru-RU":["Команды, связанные с кидзунами.","Переведите кидзуны другому участнику.","Получатель кидзун.","Количество кидзун (например: 1500, 1.5k, 2m, all или half).","Автоматически зарегистрировать ваше согласие?","Срок подтверждения (например: 30s, 5m, 1h или 1d)."],"ar-SA":["أوامر متعلقة بكيزونا.","حوّل كيزونا إلى عضو آخر.","الشخص الذي سيستلم كيزونا.","كمية كيزونا (مثل 1500 أو 1.5k أو 2m أو all أو half).","هل تريد تسجيل موافقتك تلقائيًا؟","مهلة القبول (مثل 30s أو 5m أو 1h أو 1d)."],"hi-IN":["किज़ुना से संबंधित कमांड।","किसी अन्य सदस्य को किज़ुना भेजें।","किज़ुना प्राप्त करने वाला व्यक्ति।","किज़ुना की मात्रा (जैसे 1500, 1.5k, 2m, all या half)।","क्या आपकी स्वीकृति अपने-आप दर्ज करें?","स्वीकार करने की समय-सीमा (जैसे 30s, 5m, 1h या 1d)।"],"bn-IN":["কিজুনা-সম্পর্কিত কমান্ড।","অন্য সদস্যকে কিজুনা পাঠান।","যিনি কিজুনা পাবেন।","কিজুনার পরিমাণ (যেমন 1500, 1.5k, 2m, all বা half)।","আপনার সম্মতি কি স্বয়ংক্রিয়ভাবে নথিভুক্ত হবে?","সম্মতির সময়সীমা (যেমন 30s, 5m, 1h বা 1d)।"],"nl-NL":["Commando's voor Kizunas.","Maak Kizunas over naar een ander lid.","Persoon die de Kizunas ontvangt.","Aantal Kizunas (bijv. 1500, 1.5k, 2m, all of half).","Je acceptatie automatisch registreren?","Termijn om te accepteren (bijv. 30s, 5m, 1h of 1d)."],"pl-PL":["Polecenia związane z Kizunas.","Przekaż Kizunas innemu członkowi.","Osoba, która otrzyma Kizunas.","Liczba Kizunas (np. 1500, 1.5k, 2m, all lub half).","Automatycznie zarejestrować Twoją akceptację?","Czas na akceptację (np. 30s, 5m, 1h lub 1d)."],"tr-TR":["Kizunalarla ilgili komutlar.","Başka bir üyeye Kizuna aktar.","Kizunaları alacak kişi.","Kizuna miktarı (örn. 1500, 1.5k, 2m, all veya half).","Onayın otomatik kaydedilsin mi?","Kabul süresi (örn. 30s, 5m, 1h veya 1d)."],"uk-UA":["Команди, пов’язані з кізунами.","Переказати кізуни іншому учаснику.","Особа, яка отримає кізуни.","Кількість кізун (наприклад, 1500, 1.5k, 2m, all або half).","Автоматично зареєструвати вашу згоду?","Час на прийняття (наприклад, 30s, 5m, 1h або 1d)."],"vi-VN":["Các lệnh liên quan đến Kizuna.","Chuyển Kizuna cho thành viên khác.","Người sẽ nhận Kizuna.","Số Kizuna (ví dụ: 1500, 1.5k, 2m, all hoặc half).","Tự động ghi nhận sự chấp thuận của bạn?","Thời hạn chấp nhận (ví dụ: 30s, 5m, 1h hoặc 1d)."],"th-TH":["คำสั่งที่เกี่ยวข้องกับคิซึนะ","โอนคิซึนะให้สมาชิกคนอื่น","ผู้ที่จะได้รับคิซึนะ","จำนวนคิซึนะ (เช่น 1500, 1.5k, 2m, all หรือ half)","บันทึกการยอมรับของคุณโดยอัตโนมัติหรือไม่","เวลาสำหรับยอมรับ (เช่น 30s, 5m, 1h หรือ 1d)"],"id-ID":["Perintah terkait Kizuna.","Transfer Kizuna ke anggota lain.","Orang yang akan menerima Kizuna.","Jumlah Kizuna (mis. 1500, 1.5k, 2m, all atau half).","Catat persetujuanmu secara otomatis?","Batas waktu untuk menerima (mis. 30s, 5m, 1h atau 1d)."],"ms-MY":["Perintah berkaitan Kizuna.","Pindahkan Kizuna kepada ahli lain.","Orang yang akan menerima Kizuna.","Jumlah Kizuna (cth. 1500, 1.5k, 2m, all atau half).","Daftarkan penerimaan anda secara automatik?","Tempoh untuk menerima (cth. 30s, 5m, 1h atau 1d)."],"sv-SE":["Kommandon relaterade till Kizunas.","Överför Kizunas till en annan medlem.","Personen som tar emot Kizunas.","Antal Kizunas (t.ex. 1500, 1.5k, 2m, all eller half).","Ska ditt godkännande registreras automatiskt?","Tidsgräns för att godkänna (t.ex. 30s, 5m, 1h eller 1d)."],"da-DK":["Kommandoer relateret til Kizunas.","Overfør Kizunas til et andet medlem.","Personen, der modtager Kizunas.","Antal Kizunas (f.eks. 1500, 1.5k, 2m, all eller half).","Registrer din accept automatisk?","Frist for accept (f.eks. 30s, 5m, 1h eller 1d)."],"fi-FI":["Kizunoihin liittyvät komennot.","Siirrä Kizunoita toiselle jäsenelle.","Henkilö, joka vastaanottaa Kizunat.","Kizunoiden määrä (esim. 1500, 1.5k, 2m, all tai half).","Kirjataanko hyväksyntäsi automaattisesti?","Hyväksymisaika (esim. 30s, 5m, 1h tai 1d)."]};
const PAY_DISCORD_LOCALES={"pt-BR":"pt-BR","en-US":"en-US","es-ES":"es-ES","fr-FR":"fr","ja-JP":"ja","de-DE":"de","it-IT":"it","ko-KR":"ko","zh-CN":"zh-CN","zh-TW":"zh-TW","ru-RU":"ru","ar-SA":"ar","hi-IN":"hi","nl-NL":"nl","pl-PL":"pl","tr-TR":"tr","uk-UA":"uk","vi-VN":"vi","th-TH":"th","id-ID":"id","sv-SE":"sv-SE","da-DK":"da","fi-FI":"fi"};
function payDescriptions(index){return Object.fromEntries(Object.entries(PAY_SLASH_DESCRIPTIONS).map(([language,values])=>[PAY_DISCORD_LOCALES[language],values[index]]).filter(([locale])=>Boolean(locale)));}


async function getCollections() {
  if (proposals && balances) return { proposals, balances };
  if (!MONGODB_URI) throw new Error("MONGODB_URI não está configurada.");
  if (!mongoClient) {
    mongoClient = new MongoClient(MONGODB_URI, {
      appName: "Yukina-Pay",
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
    });
  }
  await mongoClient.connect();
  const db = mongoClient.db(MONGODB_DB);
  proposals = db.collection("yukina_pay_proposals");
  balances = db.collection("economy_balances");
  await Promise.all([
    balances.createIndex(
      { userId: 1 },
      { unique: true, name: "unique_global_user_balance" }
    ),
    proposals.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 604800, name: "pay_proposal_ttl" }),
    proposals.createIndex({ guildId: 1, status: 1 }, { name: "pay_guild_status" }),
  ]);
  return { proposals, balances };
}

function format(value, language = "pt-BR") {
  try { return Math.floor(Number(value) || 0).toLocaleString(language); } catch { return Math.floor(Number(value) || 0).toLocaleString("pt-BR"); }
}
function parseDuration(input) {
  if (input == null || String(input).trim() === "") return DEFAULT_PROPOSAL_MS;
  const raw = String(input).trim().toLowerCase().replace(",", ".");
  const match = raw.match(/^(\d+(?:\.\d+)?)(s|m|h|d)$/);
  if (!match) return NaN;
  const units = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };
  const duration = Number(match[1]) * units[match[2]];
  return Number.isSafeInteger(Math.floor(duration)) && duration >= 1000 && duration <= 7 * 24 * 60 * 60 * 1000
    ? Math.floor(duration)
    : NaN;
}

function parseAmount(input, availableBalance, recipientCount) {
  const raw = String(input ?? "").trim().toLowerCase().replace(/,/g, ".");
  if (raw === "all" || raw === "half") {
    const fraction = raw === "all" ? 1 : 0.5;
    return Math.floor((Math.max(0, availableBalance) * fraction) / Math.max(1, recipientCount));
  }
  const match = raw.match(/^(\d+(?:\.\d+)?)(k|m|b|t)?$/i);
  if (!match) return NaN;
  const multipliers = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 };
  const amount = Number(match[1]) * (multipliers[(match[2] || "").toLowerCase()] || 1);
  if (!Number.isFinite(amount) || amount < 1 || amount > Number.MAX_SAFE_INTEGER) return NaN;
  return Math.floor(amount);
}

function buildRows(proposal, disabled = false, completed = false, expired = false, language = "pt-BR") {
  const count = Array.isArray(proposal.acceptedBy) ? proposal.acceptedBy.length : 0;
  const accept = new ButtonBuilder()
    .setCustomId("yukina-pay:accept:" + proposal.id)
    .setLabel(expired ? localized(language, "expiredButton") : completed ? localized(language, "completedButton") : localized(language, "acceptButton", { count }))
    .setStyle(expired ? ButtonStyle.Danger : completed ? ButtonStyle.Success : ButtonStyle.Secondary)
    .setDisabled(disabled || completed || expired);
  if (expired) accept.setEmoji({ id: "1572057685770248292" });
  return [new ActionRowBuilder().addComponents(accept)];
}

function proposalText(proposal, language = "pt-BR") {
  const timestamp = Math.floor(new Date(proposal.expiresAt).getTime() / 1000);
  return [
    localized(language, "proposalTitle"),
    "",
    localized(language, "proposalTransfer", { sender: "<@" + proposal.senderId + ">", amount: format(proposal.amount, language), recipient: "<@" + proposal.recipientId + ">" }),
    "",
    localized(language, "proposalAccept", { recipient: "<@" + proposal.recipientId + ">" }),
    "",
    localized(language, "proposalExpire", { timestamp: "<t:" + timestamp + ":F> (<t:" + timestamp + ":R>)" }),
    "",
    localized(language, "proposalSafety"),
    "",
    localized(language, "proposalDisclaimer")
  ].join("\n");
}

async function editProposalMessage(client, proposal, content, components = [], language = "pt-BR") {
  if (!proposal.channelId || !proposal.messageId) return;
  try {
    const channel = await client.channels.fetch(proposal.channelId);
    if (!channel || !channel.isTextBased()) return;
    const message = await channel.messages.fetch(proposal.messageId);
    await message.edit({ content, components, allowedMentions: { parse: [] } });
  } catch (error) {
    console.warn("[Yukina Pay] Não consegui atualizar a mensagem da proposta:", error.message);
  }
}

async function expireProposal(client, proposalId, language = "pt-BR") {
  try {
    const { proposals } = await getCollections();
    const now = new Date();
    const result = await proposals.updateOne(
      { id: proposalId, status: "pending", expiresAt: { $lte: now } },
      { $set: { status: "expired", closedAt: now } }
    );
    if (!result.modifiedCount) return;
    const proposal = await proposals.findOne({ id: proposalId });
    if (!proposal) return;
    await editProposalMessage(
      client,
      proposal,
      proposalText(proposal, language),
      buildRows(proposal, true, false, true, language)
    );  } catch (error) {
    console.error("[Yukina Pay] Falha ao expirar proposta:", error.message || error);
  }
}

async function createProposals({ guild, sender, recipients, amountInput, autoAccept = false, durationMs = DEFAULT_PROPOSAL_MS, send, client, language = "pt-BR" }) {
  if (!guild) return send({ content: localized(language, "notGuild"), privateReply: true });

  const uniqueRecipients = [];
  const seen = new Set();
  for (const recipient of recipients || []) {
    if (!recipient || recipient.bot || recipient.id === sender.id || seen.has(String(recipient.id))) continue;
    seen.add(String(recipient.id));
    uniqueRecipients.push(recipient);
  }
  if (!uniqueRecipients.length) {
    return send({
      content: localized(language, "invalidRecipients"),
      privateReply: true,
    });
  }
  try {
    const { proposals: proposalCollection, balances: balanceCollection } = await getCollections();
    const validRecipients = [];
    for (const recipient of uniqueRecipients) {
      const member = await guild.members.fetch(recipient.id).catch(() => null);
      if (member) validRecipients.push(recipient);
    }
    if (!validRecipients.length) {
      return send({ content: localized(language, "noMembers"), privateReply: true });
    }

    const senderBalance = await balanceCollection.findOne(
      { userId: String(sender.id) },
      { projection: { balance: 1 } }
    );
    const available = Math.max(0, Number(senderBalance?.balance) || 0);
    const amount = parseAmount(amountInput, available, validRecipients.length);
    if (!Number.isSafeInteger(amount) || amount < 1) {
      return send({ content: localized(language, "invalidAmount"), privateReply: true });
    }
    const total = amount * validRecipients.length;
    if (!Number.isSafeInteger(total)) {
      return send({ content: localized(language, "totalTooHigh"), privateReply: true });
    }
    if (available < total) {
      return send({
        content: localized(language, "insufficientBalance", { sender: "<@"+sender.id+">", total: format(total, language), available: format(available, language), missing: format(total-available, language), count: validRecipients.length, amount: format(amount, language) }),
        privateReply: true,
      });
    }

    // Cada destinatário recebe sua própria proposta, mensagem, contador e prazo.
    let createdCount = 0;
    for (let index = 0; index < validRecipients.length; index++) {
      const recipient = validRecipients[index];
      const now = new Date();
      const proposal = {
        id: crypto.randomUUID(),
        guildId: String(guild.id),
        senderId: String(sender.id),
        recipientId: String(recipient.id),
        amount,
        language,
        batchSize: validRecipients.length,
        batchIndex: index + 1,
        acceptedBy: autoAccept ? [String(sender.id)] : [],
        status: "pending",
        createdAt: now,
        expiresAt: new Date(now.getTime() + durationMs),
        channelId: null,
        messageId: null,
      };
      await proposalCollection.insertOne(proposal);
      const message = await send({
        content: proposalText(proposal, language),
        components: buildRows(proposal, false, false, false, language),
        allowedMentions: { users: [sender.id, recipient.id], parse: [] },
      }, index);
      if (!message || !message.id) {
        await proposalCollection.updateOne(
          { id: proposal.id, status: "pending" },
          { $set: { status: "cancelled", closedAt: new Date(), failureReason: "MESSAGE_SEND_FAILED" } }
        );
        continue;
      }
      await proposalCollection.updateOne(
        { id: proposal.id },
        { $set: { channelId: String(message.channelId), messageId: String(message.id) } }
      );
      createdCount++;
      const timer = setTimeout(() => expireProposal(client, proposal.id, language), durationMs + 500);
      if (typeof timer.unref === "function") timer.unref();
    }
    await send({
      content: createdCount
        ? localized(language, "created", { count: createdCount })
        : localized(language, "noneCreated"),
      privateReply: true,
    });
  } catch (error) {
    console.error("[Yukina Pay] Não foi possível criar as propostas de transferencias:", error);
    return send({
      content: localized(language, "createFailed"),
      flags: MessageFlags.Ephemeral,
    });
  }
}

async function handleButton(interaction) {
  const match = interaction.customId.match(/^yukina-pay:(accept|refuse):([0-9a-f-]{36})$/i);
  if (!match) return;
  const action = match[1].toLowerCase();
  const proposalId = match[2];
  await interaction.deferUpdate();
  try {
    const { proposals: proposalCollection, balances: balanceCollection } = await getCollections();
    let proposal = await proposalCollection.findOne({ id: proposalId });
    if (!proposal) {
      return interaction.followUp({ content: localized(await getUserLanguage(interaction.user.id), "proposalMissing"), flags: MessageFlags.Ephemeral });
    }
    if (String(interaction.guildId) !== String(proposal.guildId)) {
      return interaction.followUp({ content: localized(await getUserLanguage(interaction.user.id), "wrongGuild"), flags: MessageFlags.Ephemeral });
    }
    const language = proposal.language || await getUserLanguage(proposal.senderId);
    const userId = String(interaction.user.id);
    if (userId !== proposal.senderId && userId !== proposal.recipientId) {
      return interaction.followUp({
        content: localized(language, "notParticipant", { user: "<@"+userId+">", sender: "<@"+proposal.senderId+">", recipient: "<@"+proposal.recipientId+">" }),
        flags: MessageFlags.Ephemeral,
        allowedMentions: { users: [userId, proposal.senderId, proposal.recipientId], parse: [] },
      });
    }
    if (proposal.status !== "pending") {
      return interaction.followUp({ content: localized(language, "proposalClosed"), flags: MessageFlags.Ephemeral });
    }
    if (new Date(proposal.expiresAt).getTime() <= Date.now()) {
      await expireProposal(interaction.client, proposalId, language);
      return interaction.followUp({ content: localized(language, "proposalExpired"), flags: MessageFlags.Ephemeral });
    }

    if (action === "refuse") {
      const cancelled = await proposalCollection.updateOne(
        { id: proposalId, status: "pending", expiresAt: { $gt: new Date() } },
        { $set: { status: "cancelled", closedAt: new Date(), refusedBy: userId } }
      );
      if (!cancelled.modifiedCount) {
        return interaction.followUp({ content: localized(language, "alreadyAnswered"), flags: MessageFlags.Ephemeral });
      }
      proposal = await proposalCollection.findOne({ id: proposalId });
      await interaction.message.edit({
        content: localized(language, "proposalRefused"),
        components: [],
        allowedMentions: { parse: [] },
      });
      return;
    }

    const wasAccepted = Array.isArray(proposal.acceptedBy) && proposal.acceptedBy.includes(userId);
    const changed = wasAccepted
      ? await proposalCollection.updateOne(
          { id: proposalId, status: "pending", expiresAt: { $gt: new Date() }, acceptedBy: userId },
          { $pull: { acceptedBy: userId } }
        )
      : await proposalCollection.updateOne(
          { id: proposalId, status: "pending", expiresAt: { $gt: new Date() }, acceptedBy: { $ne: userId } },
          { $addToSet: { acceptedBy: userId } }
        );

    proposal = await proposalCollection.findOne({ id: proposalId });
    if (!proposal) return;
    if (!changed.modifiedCount) {
      return interaction.followUp({ content: localized(language, "alreadyAnsweredOpen"), flags: MessageFlags.Ephemeral });
    }

    if (proposal.acceptedBy.length < 2) {
      await interaction.message.edit({
        content: proposalText(proposal, language),
        components: buildRows(proposal, false, false, false, language),
        allowedMentions: { parse: [] },
      });
      return interaction.followUp({
        content: wasAccepted
          ? localized(language, "acceptanceRemoved")
          : localized(language, "acceptanceRegistered"),
        flags: MessageFlags.Ephemeral,
      });
    }

    const claim = await proposalCollection.updateOne(
      {
        id: proposalId,
        status: "pending",
        acceptedBy: { $all: [proposal.senderId, proposal.recipientId] },
        expiresAt: { $gt: new Date() },
      },
      { $set: { status: "processing", processingAt: new Date() } }
    );
    if (!claim.modifiedCount) {
      return interaction.followUp({ content: localized(language, "processing"), flags: MessageFlags.Ephemeral });
    }

    const session = mongoClient.startSession();
    let transferError = null;
    try {
      await session.withTransaction(async () => {
        const debit = await balanceCollection.updateOne(
          {
            userId: String(proposal.senderId),
            balance: { $gte: Number(proposal.amount) },
          },
          { $inc: { balance: -Number(proposal.amount) }, $set: { updatedAt: new Date() } },
          { session }
        );
        if (debit.modifiedCount !== 1) {
          const error = new Error("INSUFFICIENT_BALANCE");
          error.code = "INSUFFICIENT_BALANCE";
          throw error;
        }
        await balanceCollection.updateOne(
          { userId: String(proposal.recipientId) },
          {
            $inc: { balance: Number(proposal.amount) },
            $set: { updatedAt: new Date() },
            $setOnInsert: {
              userId: String(proposal.recipientId),
              createdAt: new Date(),
            },
          },
          { upsert: true, session }
        );
      });
    } catch (error) {
      transferError = error;
    } finally {
      await session.endSession();
    }

    if (transferError) {
      console.error("[Yukina Pay] Falha ao concluir transferência:", transferError);
      await proposalCollection.updateOne(
        { id: proposalId, status: "processing" },
        { $set: { status: "cancelled", closedAt: new Date(), failureReason: transferError.code || "TRANSFER_FAILED" } }
      );
      await interaction.message.edit({
        content: transferError.code === "INSUFFICIENT_BALANCE"
          ? localized(language, "transferInsufficient", { sender: "<@"+proposal.senderId+">", recipient: "<@"+proposal.recipientId+">" })
          : localized(language, "transferFailed", { sender: "<@"+proposal.senderId+">", recipient: "<@"+proposal.recipientId+">" }),
        components: [],
        allowedMentions: { parse: [] },
      }).catch(() => {});
      return interaction.followUp({
        content: localized(language, "transferFailedEphemeral"),
        flags: MessageFlags.Ephemeral,
      });
    }

    const senderBalanceDoc = await balanceCollection.findOne({
      userId: String(proposal.senderId),
    });
    const recipientBalanceDoc = await balanceCollection.findOne({
      userId: String(proposal.recipientId),
    });
    const senderBalance = Number(senderBalanceDoc?.balance || 0);
    const recipientBalance = Number(recipientBalanceDoc?.balance || 0);
    const [senderAhead, recipientAhead] = await Promise.all([
      balanceCollection.countDocuments({
        balance: { $gt: senderBalance },
      }),
      balanceCollection.countDocuments({
        balance: { $gt: recipientBalance },
      }),
    ]);
    const senderRank = senderAhead + 1;
    const recipientRank = recipientAhead + 1;

    await proposalCollection.updateOne(
      { id: proposalId, status: "processing" },
      { $set: { status: "completed", completedAt: new Date() } }
    );
    await interaction.message.edit({
      content: proposalText(proposal, language),
      components: buildRows(proposal, true, true, false, language),
      allowedMentions: { parse: [] },
    }).catch(error => console.warn("[Yukina Pay] Transferência concluída, mas não consegui editar a proposta:", error.message));
    await interaction.channel.send({
      content: [
        localized(language, "transactionCompleted"),
        "",
        localized(language, "transactionLine", { sender: "<@"+proposal.senderId+">", amount: format(proposal.amount, language), recipient: "<@"+proposal.recipientId+">" }),
        "",
        localized(language, "balanceLine", { user: "<@"+proposal.senderId+">", balance: format(senderBalance, language), rank: senderRank }),
        localized(language, "balanceLine", { user: "<@"+proposal.recipientId+">", balance: format(recipientBalance, language), rank: recipientRank }),
      ].join("\n"),
      allowedMentions: { users: [proposal.senderId, proposal.recipientId], parse: [] },
    }).catch(() => {});
    return interaction.followUp({
      content: localized(language, "transferSuccess"),
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    console.error("[Yukina Pay] Erro no botão:", error);
    return interaction.followUp({
      content: localized(await getUserLanguage(interaction.user.id), "processFailed"),
      flags: MessageFlags.Ephemeral,
    }).catch(() => {});
  }
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName("kizunas")
    .setDescription("Comandos relacionados às Kizunas.")
    .setDescriptionLocalizations(payDescriptions(0))
    .addSubcommand(subcommand =>
      subcommand
        .setName("pagar")
        .setDescription("Transfira Kizunas para outro membro.")
        .setDescriptionLocalizations(payDescriptions(1))
        .addUserOption(option =>
          option.setName("usuario").setDescription("Pessoa que receberá as Kizunas.").setDescriptionLocalizations(payDescriptions(2)).setRequired(true)
        )
        .addStringOption(option =>
          option.setName("valor").setDescription("Quantidade de Kizunas (ex: 1500, 1.5k, 2m, all ou half).").setDescriptionLocalizations(payDescriptions(3)).setRequired(true)
        )
        .addBooleanOption(option =>
          option.setName("aceitacao").setDescription("Registrar sua aceitação automaticamente?").setDescriptionLocalizations(payDescriptions(4)).setRequired(false)
        )
        .addStringOption(option =>
          option.setName("tempo").setDescription("Prazo para aceitar (ex: 30s, 5m, 1h ou 1d).").setDescriptionLocalizations(payDescriptions(5)).setRequired(false)
        )
    )
    .setDMPermission(false),

  aliases: ["pay", "pagar", "enviar", "transferir"],

  async execute(interaction) {
    const language = await getUserLanguage(interaction.user.id);
    const amountInput = interaction.options.getString("valor", true);
    const recipient = interaction.options.getUser("usuario", true);
    const autoAccept = interaction.options.getBoolean("aceitacao") ?? false;
    const durationInput = interaction.options.getString("tempo");
    const durationMs = parseDuration(durationInput);
    if (!Number.isFinite(durationMs)) {
      return interaction.reply({
        content: localized(language, "invalidDuration"),
        flags: MessageFlags.Ephemeral,
      });
    }
    await createProposals({
      guild: interaction.guild,
      sender: interaction.user,
      recipients: [recipient],
      amountInput,
      autoAccept,
      durationMs,
      client: interaction.client,
      language,
      send: async (payload, index = 0) => {
        if (payload.privateReply) {
          const { privateReply, ...options } = payload;
          if (interaction.replied || interaction.deferred) {
            return interaction.followUp({ ...options, flags: MessageFlags.Ephemeral });
          }
          return interaction.reply({ ...options, flags: MessageFlags.Ephemeral });
        }
        if (index === 0 && !interaction.replied && !interaction.deferred) {
          return interaction.reply(payload);
        }
        return interaction.followUp(payload);
      },
    });
  },

  async prefixExecute(message, args = []) {
    const language = await getUserLanguage(message.author.id);
    const recipients = [...message.mentions.users.values()];
    const amountInput = args.find(token => /^(?:all|half|\d+(?:[.,]\d+)?[kmbt]?)$/i.test(String(token))) ?? "";
    if (!recipients.length && args[0]) {
      const possibleIds = args.filter(token => /^\d{17,20}$/.test(String(token)));
      for (const id of possibleIds) {
        const user = await message.client.users.fetch(String(id)).catch(() => null);
        if (user) recipients.push(user);
      }
    }
    await createProposals({
      guild: message.guild,
      sender: message.author,
      recipients,
      amountInput,
      client: message.client,
      language,
      send: async payload => {
        if (payload.privateReply) return message.reply(payload.content);
        return message.channel.send(payload);
      },
    });
  },

  handleButton,
};
