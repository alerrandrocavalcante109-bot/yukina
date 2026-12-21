"use strict";
const LANGS=["pt-BR","en-US","es-ES","fr-FR","ja-JP","de-DE","it-IT","ko-KR","zh-CN","zh-TW","ru-RU","ar-SA","hi-IN","bn-IN","nl-NL","pl-PL","tr-TR","uk-UA","vi-VN","th-TH","id-ID","ms-MY","sv-SE","da-DK","fi-FI"];
const base={insufficientBalance:"🌸 {sender}, your Kizunas are not enough to start this transfer.\n\n💴 **Required:** {total} KZ\n💰 **Your balance:** {available} KZ\n🏮 **Missing:** {missing} KZ\n\nThis amount covers all proposals: {count} person(s), with {amount} KZ for each one.",proposalMissing:"🍃 This proposal no longer exists or was removed.",wrongGuild:"🏮 This proposal belongs to another server.",notParticipant:"🏮 {user}, this transfer is not yours. Only {sender} and {recipient} can accept or refuse it.",proposalClosed:"🍃 This proposal has already been closed.",proposalExpired:"⏳ This proposal expired and was cancelled.",alreadyAnswered:"🍃 This proposal was already answered or closed.",alreadyAnsweredOpen:"🍃 This proposal was already answered or expired. Try again if it is still open.",acceptanceRemoved:"🌸 Your acceptance was removed. You can accept again while the proposal is open.",acceptanceRegistered:"🌸 Your acceptance was recorded. Click again if you want to remove your confirmation.",processing:"🌙 Both confirmations were received. Yukina is completing the agreement.",transferInsufficient:"🍃 **Yukina Pay · Proposal cancelled**\n\n{sender} and {recipient}, the available Kizuna balance changed before final confirmation. No Kizunas were transferred.",transferFailed:"🌙 **Yukina Pay · Could not complete**\n\n{sender} and {recipient}, the database did not confirm the transfer. The proposal was closed.",transferFailedEphemeral:"🌙 The transfer could not be completed. No partial operation was kept.",transactionCompleted:"🌸 **Transaction completed**",transactionLine:"・<:1000008462:1572808081027637319> {sender} just transferred **{amount}** to {recipient}.",balanceLine:"💴 **Balance of {user}:** {balance} KZ · rank #{rank}",transferSuccess:"🌸 Transfer completed successfully.",processFailed:"🌙 I could not process this proposal now. Try again shortly.",notGuild:"🌸 Yukina Pay can only be used inside a server.",invalidRecipients:"🏮 Mention one or more valid server members. You cannot send to yourself, bots, or duplicate recipients.",noMembers:"🏮 None of the mentioned recipients is a member of this server.",invalidAmount:"💴 Invalid amount. Use 1500, 1.5k, 2m, 3b, 1t, all, or half.",totalTooHigh:"💴 The total transfer is too high. Reduce the amount or recipients.",noneCreated:"🌙 No proposal could be published. Try again.",createFailed:"🌙 I could not start the transfers right now. Check the database connection and try again.",created:"🌸 {count} transfer proposal(s) created successfully.",invalidDuration:"⏳ Invalid time. Use formats like 30s, 5m, 1h, or 1d (maximum 7 days).",expiredButton:"Transfer expired.",completedButton:"Transfer completed",acceptButton:"Accept {count}/2",proposalTitle:"# 💸 Kizunas Payment",proposalTransfer:"is about to transfer **{amount}** <:1000008301:1572057568086335508> to {recipient}!",proposalAccept:"**🏧 •** To complete the transfer, you and {recipient} must accept it using the button below.",proposalExpire:"**⏳ •** You have until **{timestamp}** to accept the transfer!",proposalSafety:"**⚠️ •** Only send Kizunas to people you trust. Check the recipient and amount before accepting. Do not accept payments from strangers or suspicious proposals. Once confirmed, Yukina cannot undo the transaction.",proposalDisclaimer:"**🌸 •** I am not responsible for private agreements between members."};
const overrides={
"pt-BR":{notGuild:"🌸 O Yukina Pay só pode ser usado dentro de um servidor.",invalidRecipients:"🏮 Mencione uma ou mais pessoas válidas do servidor. Não é possível enviar para si mesmo, para bots ou repetir o mesmo destinatário.",noMembers:"🏮 Nenhum dos destinatários informados é membro deste servidor.",invalidAmount:"💴 Valor inválido. Use 1500, 1.5k, 2m, 3b, 1t, all ou half.",totalTooHigh:"💴 O total da transferência é muito alto. Reduza o valor ou a quantidade de destinatários.",noneCreated:"🌙 Não foi possível publicar nenhuma proposta. Tente novamente.",createFailed:"🌙 Não consegui iniciar as transferências agora. Verifique a conexão com o banco de dados e tente novamente.",created:"🌸 {count} proposta(s) de transferência criada(s) com sucesso.",invalidDuration:"⏳ Tempo inválido. Use formatos como 30s, 5m, 1h ou 1d (máximo de 7 dias).",expiredButton:"A transferência expirou.",completedButton:"Transferência concluída",acceptButton:"Aceitar {count}/2",proposalTitle:"# 💸 Pagamento de Kizunas",proposalTransfer:"está prestes a transferir **{amount}** <:1000008301:1572057568086335508> para {recipient}!",proposalAccept:"**🏧 •** Para concluir a transferência, você e {recipient} precisam aceitar a transação clicando no botão abaixo.",proposalExpire:"**⏳ •** Vocês têm até **{timestamp}** para aceitar a transferência!",proposalSafety:"**⚠️ •** Não se esqueça: envie Kizunas apenas para pessoas confiáveis! Confira o destinatário e o valor antes de aceitar. Não aceite pagamentos de desconhecidos, não empreste Kizunas por promessas de devolução e desconfie de propostas suspeitas. Após a confirmação, a transação não poderá ser desfeita pela Yukina.",proposalDisclaimer:"**🌸 •** Eu não me responsabilizo por acordos particulares entre membros."},
"es-ES":{notGuild:"🌸 Yukina Pay solo se puede usar dentro de un servidor.",created:"🌸 Se crearon correctamente {count} propuesta(s) de transferencia.",invalidDuration:"⏳ Tiempo inválido. Usa formatos como 30s, 5m, 1h o 1d (máximo 7 días).",proposalTitle:"# 💸 Pago de Kizunas",expiredButton:"La transferencia expiró.",completedButton:"Transferencia completada",acceptButton:"Aceptar {count}/2"},
"fr-FR":{notGuild:"🌸 Yukina Pay ne peut être utilisé que dans un serveur.",created:"🌸 {count} proposition(s) de transfert créée(s) avec succès.",invalidDuration:"⏳ Durée invalide. Utilisez 30s, 5m, 1h ou 1d (maximum 7 jours).",proposalTitle:"# 💸 Paiement de Kizunas"},
"ja-JP":{notGuild:"🌸 Yukina Payはサーバー内でのみ使用できます。",created:"🌸 転送提案を{count}件作成しました。",invalidDuration:"⏳ 無効な時間です。30s、5m、1h、1dの形式を使用してください（最大7日）。",proposalTitle:"# 💸 キズナ支払い"}
};
// Textos adicionais do fluxo de propostas.
Object.assign(overrides["pt-BR"], {
  proposalTransfer:"{sender} está prestes a transferir **{amount}** <:1000008301:1572057568086335508> para {recipient}!",
  proposalAccept:"**🏧 •** Para concluir a transferência, você e {recipient} precisam aceitar a transação clicando no botão abaixo.",
  proposalRefused:"🌸 **Yukina Pay · Proposta cancelada**\nA proposta foi recusada e nenhuma Kizuna foi movimentada."
});
Object.assign(overrides["en-US"] ||= {}, {
  proposalTransfer:"{sender} is about to transfer **{amount}** <:1000008301:1572057568086335508> to {recipient}!",
  proposalRefused:"🌸 **Yukina Pay · Proposal cancelled**\nThe proposal was refused and no Kizunas were moved."
});
const proposalRows={
"es-ES":["{sender} está a punto de transferir **{amount}** <:1000008301:1572057568086335508> a {recipient}!","**🏧 •** Para completar la transferencia, tú y {recipient} deben aceptarla pulsando el botón de abajo.","🌸 **Yukina Pay · Propuesta cancelada**\nLa propuesta fue rechazada y no se transfirieron Kizunas."],
"fr-FR":["{sender} est sur le point de transférer **{amount}** <:1000008301:1572057568086335508> à {recipient} !","**🏧 •** Pour terminer le transfert, vous et {recipient} devez l’accepter en cliquant sur le bouton ci-dessous.","🌸 **Yukina Pay · Proposition annulée**\nLa proposition a été refusée et aucune Kizuna n’a été transférée."],
"ja-JP":["{sender} は {recipient} に **{amount}** <:1000008301:1572057568086335508> を送金しようとしています！","**🏧 •** 送金を完了するには、あなたと {recipient} が下のボタンで承認してください。","🌸 **Yukina Pay · 提案をキャンセル**\n提案が拒否され、キズナは移動されませんでした。"],
"de-DE":["{sender} ist dabei, **{amount}** <:1000008301:1572057568086335508> an {recipient} zu überweisen!","**🏧 •** Um die Überweisung abzuschließen, müssen du und {recipient} sie über die Schaltfläche unten bestätigen.","🌸 **Yukina Pay · Vorschlag abgebrochen**\nDer Vorschlag wurde abgelehnt. Es wurden keine Kizunas übertragen."],
"it-IT":["{sender} sta per trasferire **{amount}** <:1000008301:1572057568086335508> a {recipient}!","**🏧 •** Per completare il trasferimento, tu e {recipient} dovete accettarlo con il pulsante qui sotto.","🌸 **Yukina Pay · Proposta annullata**\nLa proposta è stata rifiutata e nessuna Kizuna è stata trasferita."],
"ko-KR":["{sender} 님이 {recipient} 님에게 **{amount}** <:1000008301:1572057568086335508>을 송금하려고 합니다!","**🏧 •** 송금을 완료하려면 본인과 {recipient} 님이 아래 버튼으로 수락해야 합니다.","🌸 **Yukina Pay · 제안 취소**\n제안이 거절되어 키즈나는 이동하지 않았습니다."],
"zh-CN":["{sender} 即将向 {recipient} 转账 **{amount}** <:1000008301:1572057568086335508>！","**🏧 •** 要完成转账，你和 {recipient} 都必须点击下方按钮接受。","🌸 **Yukina Pay · 提议已取消**\n提议已被拒绝，没有转移任何绊币。"],
"zh-TW":["{sender} 即將向 {recipient} 轉帳 **{amount}** <:1000008301:1572057568086335508>！","**🏧 •** 要完成轉帳，你和 {recipient} 都必須點擊下方按鈕接受。","🌸 **Yukina Pay · 提議已取消**\n提議已被拒絕，沒有轉移任何羈絆幣。"],
"ru-RU":["{sender} собирается перевести **{amount}** <:1000008301:1572057568086335508> пользователю {recipient}!","**🏧 •** Чтобы завершить перевод, вы и {recipient} должны подтвердить его кнопкой ниже.","🌸 **Yukina Pay · Предложение отменено**\nПредложение отклонено, кидзуны не переведены."],
"ar-SA":["{sender} على وشك تحويل **{amount}** <:1000008301:1572057568086335508> إلى {recipient}!","**🏧 •** لإكمال التحويل، يجب أن تقبله أنت و{recipient} بالضغط على الزر أدناه.","🌸 **Yukina Pay · أُلغي العرض**\nتم رفض العرض ولم يتم تحويل أي كيزونا."],
"hi-IN":["{sender} **{amount}** <:1000008301:1572057568086335508> {recipient} को भेजने वाले हैं!","**🏧 •** ट्रांसफ़र पूरा करने के लिए आपको और {recipient} को नीचे दिए बटन से स्वीकार करना होगा।","🌸 **Yukina Pay · प्रस्ताव रद्द**\nप्रस्ताव अस्वीकार कर दिया गया और कोई किज़ुना स्थानांतरित नहीं हुआ।"],
"bn-IN":["{sender} **{amount}** <:1000008301:1572057568086335508> {recipient}-কে পাঠাতে যাচ্ছেন!","**🏧 •** স্থানান্তর সম্পূর্ণ করতে আপনাকে ও {recipient}-কে নিচের বোতামে সম্মতি দিতে হবে।","🌸 **Yukina Pay · প্রস্তাব বাতিল**\nপ্রস্তাব প্রত্যাখ্যাত হয়েছে এবং কোনো কিজুনা স্থানান্তর হয়নি।"],
"nl-NL":["{sender} staat op het punt **{amount}** <:1000008301:1572057568086335508> naar {recipient} over te maken!","**🏧 •** Om de overdracht te voltooien moeten jij en {recipient} deze via de knop hieronder accepteren.","🌸 **Yukina Pay · Voorstel geannuleerd**\nHet voorstel is geweigerd en er zijn geen Kizunas overgemaakt."],
"pl-PL":["{sender} zamierza przekazać **{amount}** <:1000008301:1572057568086335508> użytkownikowi {recipient}!","**🏧 •** Aby zakończyć przelew, Ty i {recipient} musicie go zaakceptować przyciskiem poniżej.","🌸 **Yukina Pay · Propozycja anulowana**\nPropozycja została odrzucona i nie przekazano żadnych Kizunas."],
"tr-TR":["{sender}, {recipient} kullanıcısına **{amount}** <:1000008301:1572057568086335508> aktarmak üzere!","**🏧 •** Aktarımı tamamlamak için sen ve {recipient} aşağıdaki düğmeyle kabul etmelisiniz.","🌸 **Yukina Pay · Teklif iptal edildi**\nTeklif reddedildi ve hiçbir Kizuna aktarılmadı."],
"uk-UA":["{sender} збирається переказати **{amount}** <:1000008301:1572057568086335508> користувачу {recipient}!","**🏧 •** Щоб завершити переказ, ви та {recipient} маєте підтвердити його кнопкою нижче.","🌸 **Yukina Pay · Пропозицію скасовано**\nПропозицію відхилено, жодної кізуни не переказано."],
"vi-VN":["{sender} sắp chuyển **{amount}** <:1000008301:1572057568086335508> cho {recipient}!","**🏧 •** Để hoàn tất, bạn và {recipient} phải chấp nhận bằng nút bên dưới.","🌸 **Yukina Pay · Đã hủy đề xuất**\nĐề xuất bị từ chối và không có Kizuna nào được chuyển."],
"th-TH":["{sender} กำลังจะโอน **{amount}** <:1000008301:1572057568086335508> ให้ {recipient}!","**🏧 •** เพื่อให้การโอนเสร็จสมบูรณ์ คุณและ {recipient} ต้องยอมรับด้วยปุ่มด้านล่าง","🌸 **Yukina Pay · ยกเลิกข้อเสนอ**\nข้อเสนอถูกปฏิเสธและไม่มีการโอนคิซึนะ"],
"id-ID":["{sender} akan mentransfer **{amount}** <:1000008301:1572057568086335508> kepada {recipient}!","**🏧 •** Untuk menyelesaikan transfer, kamu dan {recipient} harus menyetujuinya lewat tombol di bawah.","🌸 **Yukina Pay · Usulan dibatalkan**\nUsulan ditolak dan tidak ada Kizuna yang ditransfer."],
"ms-MY":["{sender} akan memindahkan **{amount}** <:1000008301:1572057568086335508> kepada {recipient}!","**🏧 •** Untuk melengkapkan pindahan, anda dan {recipient} perlu menerimanya melalui butang di bawah.","🌸 **Yukina Pay · Cadangan dibatalkan**\nCadangan ditolak dan tiada Kizuna dipindahkan."],
"sv-SE":["{sender} är på väg att överföra **{amount}** <:1000008301:1572057568086335508> till {recipient}!","**🏧 •** För att slutföra överföringen måste du och {recipient} godkänna den med knappen nedan.","🌸 **Yukina Pay · Förslaget avbrutet**\nFörslaget avvisades och inga Kizunas överfördes."],
"da-DK":["{sender} er ved at overføre **{amount}** <:1000008301:1572057568086335508> til {recipient}!","**🏧 •** For at fuldføre overførslen skal du og {recipient} acceptere den med knappen nedenfor.","🌸 **Yukina Pay · Forslag annulleret**\nForslaget blev afvist, og ingen Kizunas blev overført."],
"fi-FI":["{sender} on siirtämässä **{amount}** <:1000008301:1572057568086335508> käyttäjälle {recipient}!","**🏧 •** Viimeistelläksenne siirron sinun ja käyttäjän {recipient} on hyväksyttävä se alla olevalla painikkeella.","🌸 **Yukina Pay · Ehdotus peruttu**\nEhdotus hylättiin eikä Kizunoita siirretty."]
};
for(const [lang,[proposalTransfer,proposalAccept,proposalRefused]] of Object.entries(proposalRows)) Object.assign(overrides[lang] ||= {}, {proposalTransfer,proposalAccept,proposalRefused});
const buttonRows={
  "es-ES": [
    "Aceptar {count}/2",
    "Transferencia expirada.",
    "Transferencia completada",
    "Transferencia completada correctamente."
  ],
  "fr-FR": [
    "Accepter {count}/2",
    "Transfert expiré.",
    "Transfert terminé",
    "Transfert effectué avec succès."
  ],
  "ja-JP": [
    "承認 {count}/2",
    "送金期限切れ。",
    "送金完了",
    "送金が正常に完了しました。"
  ],
  "de-DE": [
    "Annehmen {count}/2",
    "Überweisung abgelaufen.",
    "Überweisung abgeschlossen",
    "Überweisung erfolgreich abgeschlossen."
  ],
  "it-IT": [
    "Accetta {count}/2",
    "Trasferimento scaduto.",
    "Trasferimento completato",
    "Trasferimento completato con successo."
  ],
  "ko-KR": [
    "수락 {count}/2",
    "송금 기한 만료.",
    "송금 완료",
    "송금이 완료되었습니다."
  ],
  "zh-CN": [
    "接受 {count}/2",
    "转账已过期。",
    "转账完成",
    "转账成功。"
  ],
  "zh-TW": [
    "接受 {count}/2",
    "轉帳已過期。",
    "轉帳完成",
    "轉帳成功。"
  ],
  "ru-RU": [
    "Принять {count}/2",
    "Срок перевода истёк.",
    "Перевод завершён",
    "Перевод успешно завершён."
  ],
  "ar-SA": [
    "قبول {count}/2",
    "انتهت صلاحية التحويل.",
    "اكتمل التحويل",
    "تم التحويل بنجاح."
  ],
  "hi-IN": [
    "स्वीकार करें {count}/2",
    "ट्रांसफ़र की समय सीमा समाप्त।",
    "ट्रांसफ़र पूरा",
    "ट्रांसफ़र सफलतापूर्वक पूरा हुआ।"
  ],
  "bn-IN": [
    "গ্রহণ করুন {count}/2",
    "স্থানান্তরের সময় শেষ।",
    "স্থানান্তর সম্পন্ন",
    "স্থানান্তর সফল হয়েছে।"
  ],
  "nl-NL": [
    "Accepteren {count}/2",
    "Overdracht verlopen.",
    "Overdracht voltooid",
    "Overdracht geslaagd."
  ],
  "pl-PL": [
    "Akceptuj {count}/2",
    "Przelew wygasł.",
    "Przelew ukończony",
    "Przelew zakończony pomyślnie."
  ],
  "tr-TR": [
    "Kabul et {count}/2",
    "Aktarımın süresi doldu.",
    "Aktarım tamamlandı",
    "Aktarım başarıyla tamamlandı."
  ],
  "uk-UA": [
    "Прийняти {count}/2",
    "Термін переказу минув.",
    "Переказ завершено",
    "Переказ успішно завершено."
  ],
  "vi-VN": [
    "Chấp nhận {count}/2",
    "Giao dịch đã hết hạn.",
    "Đã hoàn tất chuyển",
    "Chuyển thành công."
  ],
  "th-TH": [
    "ยอมรับ {count}/2",
    "การโอนหมดเวลาแล้ว",
    "โอนสำเร็จ",
    "โอนสำเร็จแล้ว"
  ],
  "id-ID": [
    "Terima {count}/2",
    "Transfer kedaluwarsa.",
    "Transfer selesai",
    "Transfer berhasil."
  ],
  "ms-MY": [
    "Terima {count}/2",
    "Pindahan tamat tempoh.",
    "Pindahan selesai",
    "Pindahan berjaya."
  ],
  "sv-SE": [
    "Acceptera {count}/2",
    "Överföringen har löpt ut.",
    "Överföring slutförd",
    "Överföringen lyckades."
  ],
  "da-DK": [
    "Acceptér {count}/2",
    "Overførslen er udløbet.",
    "Overførsel fuldført",
    "Overførslen lykkedes."
  ],
  "fi-FI": [
    "Hyväksy {count}/2",
    "Siirto vanhentui.",
    "Siirto valmis",
    "Siirto onnistui."
  ]
};
for (const [lang,[acceptButton,expiredButton,completedButton,transferSuccess]] of Object.entries(buttonRows)) Object.assign(overrides[lang] ||= {}, {acceptButton,expiredButton,completedButton,transferSuccess});

Object.assign(overrides["pt-BR"], {
 insufficientBalance:"🌸 {sender}, você não tem Kizunas suficientes para iniciar a transferência.\\n\\n💴 **Necessário:** {total} KZ\\n💰 **Seu saldo:** {available} KZ\\n🏮 **Faltam:** {missing} KZ\\n\\nSão {count} destinatário(s), com {amount} KZ para cada um.",
 proposalMissing:"🍃 Esta proposta não existe mais ou foi removida.",
 wrongGuild:"🏮 Esta proposta pertence a outro servidor.",
 notParticipant:"🏮 {user}, esta transferência não é sua. Apenas {sender} e {recipient} podem aceitá-la ou recusá-la.",
 proposalClosed:"🍃 Esta proposta já foi encerrada.",
 proposalExpired:"⏳ Esta proposta expirou e foi cancelada.",
 alreadyAnswered:"🍃 Esta proposta já foi respondida ou encerrada.",
 alreadyAnsweredOpen:"🍃 Esta proposta já foi respondida ou expirou.",
 acceptanceRemoved:"🌸 Sua aceitação foi removida. Você pode aceitar novamente enquanto a proposta estiver aberta.",
 acceptanceRegistered:"🌸 Sua aceitação foi registrada. Clique novamente para removê-la.",
 processing:"🌙 As duas confirmações foram recebidas. A Yukina está concluindo o acordo.",
 transferInsufficient:"🍃 **Yukina Pay · Proposta cancelada**\\n\\n{sender} e {recipient}, o saldo disponível mudou antes da confirmação final. Nenhuma Kizuna foi transferida.",
 transferFailed:"🌙 **Yukina Pay · Não foi possível concluir**\\n\\n{sender} e {recipient}, o banco de dados não confirmou a transferência. A proposta foi encerrada.",
 transferFailedEphemeral:"🌙 Não foi possível concluir a transferência.",
 transactionCompleted:"🌸 **Transação concluída**",
 transactionLine:"・<:1000008462:1572808081027637319> {sender} transferiu **{amount}** para {recipient}.",
 balanceLine:"💴 **Saldo de {user}:** {balance} KZ · rank #{rank}",
 transferSuccess:"🌸 Transferência concluída com sucesso.",
 processFailed:"🌙 Não consegui processar esta proposta agora. Tente novamente em breve."
});

const LOCALES=Object.fromEntries(LANGS.map(l=>[l,{...base,...(overrides[l]||{})}]));
function getMessage(language,key,vars={}){const t=LOCALES[language]?.[key]||LOCALES["pt-BR"][key]||key;return String(t).replace(/\{([a-zA-Z0-9_]+)\}/g,(_,n)=>Object.prototype.hasOwnProperty.call(vars,n)?String(vars[n]):"");}
module.exports={LOCALES,getMessage};