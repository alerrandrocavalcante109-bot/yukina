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
overrides["en-US"] ||= {}; overrides["en-US"].proposalRefused ||= "🌸 **Yukina Pay · Proposal cancelled**\nThe proposal was refused and no Kizunas were moved.";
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
 insufficientBalance:"🌸 {sender}, você não tem Kizunas suficientes para iniciar a transferência.\n\n💴 **Necessário:** {total} KZ\n💰 **Seu saldo:** {available} KZ\n🏮 **Faltam:** {missing} KZ\n\nSão {count} destinatário(s), com {amount} KZ para cada um.",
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
 transferInsufficient:"🍃 **Yukina Pay · Proposta cancelada**\n\n{sender} e {recipient}, o saldo disponível mudou antes da confirmação final. Nenhuma Kizuna foi transferida.",
 transferFailed:"🌙 **Yukina Pay · Não foi possível concluir**\n\n{sender} e {recipient}, o banco de dados não confirmou a transferência. A proposta foi encerrada.",
 transferFailedEphemeral:"🌙 Não foi possível concluir a transferência.",
 transactionCompleted:"🌸 **Transação concluída**",
 transactionLine:"・<:1000008462:1572808081027637319> {sender} transferiu **{amount}** para {recipient}.",
 balanceLine:"💴 **Saldo de {user}:** {balance} KZ · rank #{rank}",
 transferSuccess:"🌸 Transferência concluída com sucesso.",
 processFailed:"🌙 Não consegui processar esta proposta agora. Tente novamente em breve."
});


const publicRows={
  "es-ES": [
    "**⏳ •** ¡Tienen hasta **{timestamp}** para aceptar!",
    "**⚠️ •** Envía Kizunas solo a personas de confianza. Comprueba el destinatario y el importe. No aceptes propuestas sospechosas. Una vez confirmada, Yukina no puede deshacer la transacción.",
    "**🌸 •** No me responsabilizo de acuerdos privados entre miembros.",
    "🌸 **Transacción completada**",
    "・<:1000008462:1572808081027637319> {sender} transfirió **{amount}** a {recipient}.",
    "💴 **Saldo de {user}:** {balance} KZ · puesto #{rank}"
  ],
  "fr-FR": [
    "**⏳ •** Vous avez jusqu’à **{timestamp}** pour accepter !",
    "**⚠️ •** Envoyez des Kizunas uniquement à des personnes de confiance. Vérifiez le destinataire et le montant. Refusez les propositions suspectes. Une fois confirmée, Yukina ne peut pas annuler la transaction.",
    "**🌸 •** Je ne suis pas responsable des accords privés entre membres.",
    "🌸 **Transaction terminée**",
    "・<:1000008462:1572808081027637319> {sender} a transféré **{amount}** à {recipient}.",
    "💴 **Solde de {user} :** {balance} KZ · rang #{rank}"
  ],
  "ja-JP": [
    "**⏳ •** 承認期限は **{timestamp}** です！",
    "**⚠️ •** 信頼できる人にのみキズナを送ってください。宛先と金額を確認し、不審な提案は承認しないでください。確定後はYukinaによる取り消しはできません。",
    "**🌸 •** メンバー間の個人的な約束には責任を負いません。",
    "🌸 **取引完了**",
    "・<:1000008462:1572808081027637319> {sender} が {recipient} に **{amount}** を送金しました。",
    "💴 **{user} の残高:** {balance} KZ · 順位 #{rank}"
  ],
  "de-DE": [
    "**⏳ •** Ihr habt bis **{timestamp}** Zeit zur Bestätigung!",
    "**⚠️ •** Sende Kizunas nur an vertrauenswürdige Personen. Prüfe Empfänger und Betrag. Lehne verdächtige Angebote ab. Nach Bestätigung kann Yukina die Transaktion nicht rückgängig machen.",
    "**🌸 •** Ich bin nicht für private Vereinbarungen zwischen Mitgliedern verantwortlich.",
    "🌸 **Transaktion abgeschlossen**",
    "・<:1000008462:1572808081027637319> {sender} hat **{amount}** an {recipient} übertragen.",
    "💴 **Guthaben von {user}:** {balance} KZ · Rang #{rank}"
  ],
  "it-IT": [
    "**⏳ •** Avete tempo fino a **{timestamp}** per accettare!",
    "**⚠️ •** Invia Kizunas solo a persone fidate. Controlla destinatario e importo. Non accettare proposte sospette. Dopo la conferma Yukina non può annullare la transazione.",
    "**🌸 •** Non sono responsabile degli accordi privati tra membri.",
    "🌸 **Transazione completata**",
    "・<:1000008462:1572808081027637319> {sender} ha trasferito **{amount}** a {recipient}.",
    "💴 **Saldo di {user}:** {balance} KZ · posizione #{rank}"
  ],
  "ko-KR": [
    "**⏳ •** **{timestamp}**까지 수락해야 합니다!",
    "**⚠️ •** 신뢰하는 사람에게만 키즈나를 보내세요. 받는 사람과 금액을 확인하고 의심스러운 제안은 수락하지 마세요. 확정 후 Yukina는 거래를 취소할 수 없습니다.",
    "**🌸 •** 회원 간 개인적인 약속에 대해 책임지지 않습니다.",
    "🌸 **거래 완료**",
    "・<:1000008462:1572808081027637319> {sender} 님이 {recipient} 님에게 **{amount}**을 송금했습니다.",
    "💴 **{user} 잔액:** {balance} KZ · 순위 #{rank}"
  ],
  "zh-CN": [
    "**⏳ •** 请在 **{timestamp}** 前接受！",
    "**⚠️ •** 只向信任的人发送绊币。请核对收款人和金额，不要接受可疑提议。确认后 Yukina 无法撤销交易。",
    "**🌸 •** 我不对成员之间的私人约定负责。",
    "🌸 **交易完成**",
    "・<:1000008462:1572808081027637319> {sender} 向 {recipient} 转账 **{amount}**。",
    "💴 **{user} 的余额：** {balance} KZ · 排名 #{rank}"
  ],
  "zh-TW": [
    "**⏳ •** 請在 **{timestamp}** 前接受！",
    "**⚠️ •** 只向信任的人傳送羈絆幣。請核對收款人和金額，不要接受可疑提議。確認後 Yukina 無法撤銷交易。",
    "**🌸 •** 我不對成員之間的私人約定負責。",
    "🌸 **交易完成**",
    "・<:1000008462:1572808081027637319> {sender} 向 {recipient} 轉帳 **{amount}**。",
    "💴 **{user} 的餘額：** {balance} KZ · 排名 #{rank}"
  ],
  "ru-RU": [
    "**⏳ •** Принять можно до **{timestamp}**!",
    "**⚠️ •** Отправляйте кидзуны только тем, кому доверяете. Проверьте получателя и сумму. Не принимайте подозрительные предложения. После подтверждения Yukina не сможет отменить перевод.",
    "**🌸 •** Я не отвечаю за личные договорённости участников.",
    "🌸 **Транзакция завершена**",
    "・<:1000008462:1572808081027637319> {sender} перевёл(а) **{amount}** пользователю {recipient}.",
    "💴 **Баланс {user}:** {balance} KZ · ранг #{rank}"
  ],
  "ar-SA": [
    "**⏳ •** لديكما حتى **{timestamp}** للقبول!",
    "**⚠️ •** أرسل الكيزونا لأشخاص تثق بهم فقط. تحقق من المستلم والمبلغ ولا تقبل العروض المشبوهة. بعد التأكيد لا تستطيع Yukina إلغاء المعاملة.",
    "**🌸 •** لست مسؤولاً عن الاتفاقات الخاصة بين الأعضاء.",
    "🌸 **اكتملت المعاملة**",
    "・<:1000008462:1572808081027637319> حوّل {sender} مبلغ **{amount}** إلى {recipient}.",
    "💴 **رصيد {user}:** {balance} KZ · الترتيب #{rank}"
  ],
  "hi-IN": [
    "**⏳ •** स्वीकार करने के लिए **{timestamp}** तक का समय है!",
    "**⚠️ •** केवल भरोसेमंद लोगों को किज़ुना भेजें। प्राप्तकर्ता और राशि जाँचें। संदिग्ध प्रस्ताव स्वीकार न करें। पुष्टि के बाद Yukina लेनदेन वापस नहीं कर सकती।",
    "**🌸 •** सदस्यों के निजी समझौतों के लिए मैं ज़िम्मेदार नहीं हूँ।",
    "🌸 **लेनदेन पूरा**",
    "・<:1000008462:1572808081027637319> {sender} ने {recipient} को **{amount}** भेजे।",
    "💴 **{user} का बैलेंस:** {balance} KZ · रैंक #{rank}"
  ],
  "bn-IN": [
    "**⏳ •** গ্রহণের সময়সীমা **{timestamp}**!",
    "**⚠️ •** শুধু বিশ্বস্ত ব্যক্তিকে কিজুনা পাঠান। প্রাপক ও পরিমাণ যাচাই করুন। সন্দেহজনক প্রস্তাব গ্রহণ করবেন না। নিশ্চিত হলে Yukina লেনদেন ফেরাতে পারবে না।",
    "**🌸 •** সদস্যদের ব্যক্তিগত চুক্তির জন্য আমি দায়ী নই।",
    "🌸 **লেনদেন সম্পন্ন**",
    "・<:1000008462:1572808081027637319> {sender} {recipient}-কে **{amount}** পাঠিয়েছেন।",
    "💴 **{user}-এর ব্যালেন্স:** {balance} KZ · র‍্যাঙ্ক #{rank}"
  ],
  "nl-NL": [
    "**⏳ •** Accepteer vóór **{timestamp}**!",
    "**⚠️ •** Stuur Kizunas alleen naar vertrouwde mensen. Controleer ontvanger en bedrag. Accepteer geen verdachte voorstellen. Na bevestiging kan Yukina de transactie niet terugdraaien.",
    "**🌸 •** Ik ben niet verantwoordelijk voor privéafspraken tussen leden.",
    "🌸 **Transactie voltooid**",
    "・<:1000008462:1572808081027637319> {sender} heeft **{amount}** overgemaakt aan {recipient}.",
    "💴 **Saldo van {user}:** {balance} KZ · rang #{rank}"
  ],
  "pl-PL": [
    "**⏳ •** Macie czas do **{timestamp}** na akceptację!",
    "**⚠️ •** Wysyłaj Kizunas tylko zaufanym osobom. Sprawdź odbiorcę i kwotę. Nie przyjmuj podejrzanych propozycji. Po potwierdzeniu Yukina nie może cofnąć transakcji.",
    "**🌸 •** Nie odpowiadam za prywatne umowy między członkami.",
    "🌸 **Transakcja zakończona**",
    "・<:1000008462:1572808081027637319> {sender} przekazał(a) **{amount}** użytkownikowi {recipient}.",
    "💴 **Saldo {user}:** {balance} KZ · ranga #{rank}"
  ],
  "tr-TR": [
    "**⏳ •** Kabul etmek için son zaman: **{timestamp}**!",
    "**⚠️ •** Kizunaları yalnızca güvendiğin kişilere gönder. Alıcıyı ve miktarı kontrol et. Şüpheli teklifleri kabul etme. Onaydan sonra Yukina işlemi geri alamaz.",
    "**🌸 •** Üyeler arasındaki özel anlaşmalardan sorumlu değilim.",
    "🌸 **İşlem tamamlandı**",
    "・<:1000008462:1572808081027637319> {sender}, {recipient} kişisine **{amount}** aktardı.",
    "💴 **{user} bakiyesi:** {balance} KZ · sıra #{rank}"
  ],
  "uk-UA": [
    "**⏳ •** Прийняти можна до **{timestamp}**!",
    "**⚠️ •** Надсилайте кізуни лише тим, кому довіряєте. Перевірте одержувача й суму. Не приймайте підозрілих пропозицій. Після підтвердження Yukina не зможе скасувати транзакцію.",
    "**🌸 •** Я не відповідаю за приватні домовленості учасників.",
    "🌸 **Транзакцію завершено**",
    "・<:1000008462:1572808081027637319> {sender} переказав(ла) **{amount}** користувачу {recipient}.",
    "💴 **Баланс {user}:** {balance} KZ · ранг #{rank}"
  ],
  "vi-VN": [
    "**⏳ •** Bạn có đến **{timestamp}** để chấp nhận!",
    "**⚠️ •** Chỉ gửi Kizuna cho người đáng tin. Kiểm tra người nhận và số tiền. Không chấp nhận đề xuất đáng ngờ. Sau khi xác nhận, Yukina không thể hoàn tác giao dịch.",
    "**🌸 •** Tôi không chịu trách nhiệm về thỏa thuận riêng giữa các thành viên.",
    "🌸 **Giao dịch hoàn tất**",
    "・<:1000008462:1572808081027637319> {sender} đã chuyển **{amount}** cho {recipient}.",
    "💴 **Số dư của {user}:** {balance} KZ · hạng #{rank}"
  ],
  "th-TH": [
    "**⏳ •** ยอมรับได้ถึง **{timestamp}**!",
    "**⚠️ •** ส่งคิซึนะให้คนที่ไว้ใจเท่านั้น ตรวจสอบผู้รับและจำนวน อย่ารับข้อเสนอที่น่าสงสัย เมื่อยืนยันแล้ว Yukina ไม่สามารถย้อนธุรกรรมได้",
    "**🌸 •** ฉันไม่รับผิดชอบข้อตกลงส่วนตัวระหว่างสมาชิก",
    "🌸 **ธุรกรรมเสร็จสมบูรณ์**",
    "・<:1000008462:1572808081027637319> {sender} โอน **{amount}** ให้ {recipient}",
    "💴 **ยอดของ {user}:** {balance} KZ · อันดับ #{rank}"
  ],
  "id-ID": [
    "**⏳ •** Terima sebelum **{timestamp}**!",
    "**⚠️ •** Kirim Kizuna hanya kepada orang tepercaya. Periksa penerima dan jumlahnya. Jangan terima usulan mencurigakan. Setelah dikonfirmasi, Yukina tidak dapat membatalkan transaksi.",
    "**🌸 •** Saya tidak bertanggung jawab atas kesepakatan pribadi antaranggota.",
    "🌸 **Transaksi selesai**",
    "・<:1000008462:1572808081027637319> {sender} mentransfer **{amount}** kepada {recipient}.",
    "💴 **Saldo {user}:** {balance} KZ · peringkat #{rank}"
  ],
  "ms-MY": [
    "**⏳ •** Terima sebelum **{timestamp}**!",
    "**⚠️ •** Hantar Kizuna hanya kepada orang yang dipercayai. Semak penerima dan jumlah. Jangan terima cadangan mencurigakan. Selepas disahkan, Yukina tidak boleh membatalkan transaksi.",
    "**🌸 •** Saya tidak bertanggungjawab atas perjanjian peribadi antara ahli.",
    "🌸 **Transaksi selesai**",
    "・<:1000008462:1572808081027637319> {sender} memindahkan **{amount}** kepada {recipient}.",
    "💴 **Baki {user}:** {balance} KZ · kedudukan #{rank}"
  ],
  "sv-SE": [
    "**⏳ •** Godkänn senast **{timestamp}**!",
    "**⚠️ •** Skicka Kizunas endast till personer du litar på. Kontrollera mottagare och belopp. Acceptera inte misstänkta förslag. Efter bekräftelse kan Yukina inte återställa transaktionen.",
    "**🌸 •** Jag ansvarar inte för privata avtal mellan medlemmar.",
    "🌸 **Transaktion slutförd**",
    "・<:1000008462:1572808081027637319> {sender} överförde **{amount}** till {recipient}.",
    "💴 **Saldo för {user}:** {balance} KZ · rank #{rank}"
  ],
  "da-DK": [
    "**⏳ •** Accepter inden **{timestamp}**!",
    "**⚠️ •** Send kun Kizunas til personer, du stoler på. Kontrollér modtager og beløb. Accepter ikke mistænkelige forslag. Efter bekræftelse kan Yukina ikke fortryde transaktionen.",
    "**🌸 •** Jeg er ikke ansvarlig for private aftaler mellem medlemmer.",
    "🌸 **Transaktion fuldført**",
    "・<:1000008462:1572808081027637319> {sender} overførte **{amount}** til {recipient}.",
    "💴 **Saldo for {user}:** {balance} KZ · rang #{rank}"
  ],
  "fi-FI": [
    "**⏳ •** Hyväksy viimeistään **{timestamp}**!",
    "**⚠️ •** Lähetä Kizunoita vain luotettaville ihmisille. Tarkista vastaanottaja ja summa. Älä hyväksy epäilyttäviä ehdotuksia. Vahvistettua tapahtumaa Yukina ei voi perua.",
    "**🌸 •** En vastaa jäsenten yksityisistä sopimuksista.",
    "🌸 **Tapahtuma valmis**",
    "・<:1000008462:1572808081027637319> {sender} siirsi **{amount}** käyttäjälle {recipient}.",
    "💴 **Käyttäjän {user} saldo:** {balance} KZ · sijoitus #{rank}"
  ]
};
for (const [lang,[proposalExpire,proposalSafety,proposalDisclaimer,transactionCompleted,transactionLine,balanceLine]] of Object.entries(publicRows)) Object.assign(overrides[lang] ||= {}, {proposalExpire,proposalSafety,proposalDisclaimer,transactionCompleted,transactionLine,balanceLine});


Object.assign(overrides["de-DE"], {
 insufficientBalance:"🌸 {sender}, du hast nicht genug Kizunas für diese Überweisung.\\n\\n💴 **Benötigt:** {total} KZ\\n💰 **Dein Guthaben:** {available} KZ\\n🏮 **Fehlend:** {missing} KZ\\n\\nFür {count} Empfänger mit jeweils {amount} KZ.",
 proposalMissing:"🍃 Dieser Vorschlag existiert nicht mehr oder wurde entfernt.",
 wrongGuild:"🏮 Dieser Vorschlag gehört zu einem anderen Server.",
 notParticipant:"🏮 {user}, diese Überweisung gehört nicht dir. Nur {sender} und {recipient} können sie annehmen oder ablehnen.",
 proposalClosed:"🍃 Dieser Vorschlag wurde bereits geschlossen.",
 proposalExpired:"⏳ Dieser Vorschlag ist abgelaufen und wurde abgebrochen.",
 alreadyAnswered:"🍃 Dieser Vorschlag wurde bereits beantwortet oder geschlossen.",
 alreadyAnsweredOpen:"🍃 Dieser Vorschlag wurde bereits beantwortet oder ist abgelaufen. Versuche es erneut, falls er noch offen ist.",
 acceptanceRemoved:"🌸 Deine Bestätigung wurde entfernt. Solange der Vorschlag offen ist, kannst du erneut bestätigen.",
 acceptanceRegistered:"🌸 Deine Bestätigung wurde gespeichert. Klicke erneut, um sie zu entfernen.",
 processing:"🌙 Beide Bestätigungen sind eingegangen. Yukina schließt die Vereinbarung ab.",
 transferInsufficient:"🍃 **Yukina Pay · Vorschlag abgebrochen**\\n\\n{sender} und {recipient}, das verfügbare Guthaben hat sich vor der endgültigen Bestätigung geändert. Es wurden keine Kizunas übertragen.",
 transferFailed:"🌙 **Yukina Pay · Abschluss nicht möglich**\\n\\n{sender} und {recipient}, die Datenbank hat die Überweisung nicht bestätigt. Der Vorschlag wurde geschlossen.",
 transferFailedEphemeral:"🌙 Die Überweisung konnte nicht abgeschlossen werden. Es wurde keine Teiloperation beibehalten.",
 processFailed:"🌙 Dieser Vorschlag konnte gerade nicht verarbeitet werden. Versuche es gleich noch einmal.",
 notGuild:"🌸 Yukina Pay kann nur auf einem Server verwendet werden.",
 invalidRecipients:"🏮 Erwähne einen oder mehrere gültige Servermitglieder. Du kannst nicht an dich selbst, Bots oder denselben Empfänger mehrfach senden.",
 noMembers:"🏮 Keiner der genannten Empfänger ist Mitglied dieses Servers.",
 invalidAmount:"💴 Ungültiger Betrag. Verwende 1500, 1.5k, 2m, 3b, 1t, all oder half.",
 totalTooHigh:"💴 Der Gesamtbetrag ist zu hoch. Reduziere den Betrag oder die Anzahl der Empfänger.",
 noneCreated:"🌙 Es konnte kein Vorschlag veröffentlicht werden. Versuche es erneut.",
 createFailed:"🌙 Die Überweisungen konnten gerade nicht gestartet werden. Prüfe die Datenbankverbindung und versuche es erneut.",
 created:"🌸 {count} Überweisungsvorschlag/-vorschläge erfolgreich erstellt.",
 invalidDuration:"⏳ Ungültige Dauer. Verwende 30s, 5m, 1h oder 1d (maximal 7 Tage)."
});

Object.assign(overrides['it-IT'], {
  "insufficientBalance": "🌸 {sender}, non hai abbastanza Kizunas per iniziare il trasferimento.\n\n💴 **Richiesto:** {total} KZ\n💰 **Saldo:** {available} KZ\n🏮 **Mancano:** {missing} KZ\n\n{count} destinatari, {amount} KZ ciascuno.",
  "proposalMissing": "🍃 Questa proposta non esiste più o è stata rimossa.",
  "wrongGuild": "🏮 Questa proposta appartiene a un altro server.",
  "notParticipant": "🏮 {user}, questo trasferimento non è tuo. Solo {sender} e {recipient} possono accettarlo o rifiutarlo.",
  "proposalClosed": "🍃 Questa proposta è già stata chiusa.",
  "proposalExpired": "⏳ Questa proposta è scaduta ed è stata annullata.",
  "alreadyAnswered": "🍃 Questa proposta ha già ricevuto risposta o è stata chiusa.",
  "alreadyAnsweredOpen": "🍃 Questa proposta ha già ricevuto risposta o è scaduta. Riprova se è ancora aperta.",
  "acceptanceRemoved": "🌸 La tua accettazione è stata rimossa. Puoi accettare di nuovo finché la proposta è aperta.",
  "acceptanceRegistered": "🌸 La tua accettazione è stata registrata. Clicca di nuovo per rimuoverla.",
  "processing": "🌙 Entrambe le conferme sono state ricevute. Yukina sta completando l’accordo.",
  "transferInsufficient": "🍃 **Yukina Pay · Proposta annullata**\n\n{sender} e {recipient}, il saldo disponibile è cambiato prima della conferma finale. Nessuna Kizuna è stata trasferita.",
  "transferFailed": "🌙 **Yukina Pay · Impossibile completare**\n\n{sender} e {recipient}, il database non ha confermato il trasferimento. La proposta è stata chiusa.",
  "transferFailedEphemeral": "🌙 Impossibile completare il trasferimento. Nessuna operazione parziale è stata mantenuta.",
  "processFailed": "🌙 Impossibile elaborare la proposta ora. Riprova tra poco.",
  "notGuild": "🌸 Yukina Pay è utilizzabile solo in un server.",
  "invalidRecipients": "🏮 Menziona uno o più membri validi. Non puoi inviare a te stesso, ai bot o più volte allo stesso destinatario.",
  "noMembers": "🏮 Nessuno dei destinatari indicati è membro di questo server.",
  "invalidAmount": "💴 Importo non valido. Usa 1500, 1.5k, 2m, 3b, 1t, all o half.",
  "totalTooHigh": "💴 Il totale è troppo alto. Riduci l’importo o il numero di destinatari.",
  "noneCreated": "🌙 Nessuna proposta pubblicata. Riprova.",
  "createFailed": "🌙 Impossibile avviare i trasferimenti. Controlla la connessione al database e riprova.",
  "created": "🌸 {count} proposte di trasferimento create con successo.",
  "invalidDuration": "⏳ Durata non valida. Usa 30s, 5m, 1h o 1d (massimo 7 giorni)."
});

// Cobertura manual ampliada: validações e respostas completas para espanhol, francês e japonês.
Object.assign(overrides["es-ES"] ||= {}, {
  "insufficientBalance": "🌸 {sender}, no tienes suficientes Kizunas para iniciar esta transferencia.\n\n💴 **Necesario:** {total} KZ\n💰 **Tu saldo:** {available} KZ\n🏮 **Faltan:** {missing} KZ\n\n{count} destinatario(s), con {amount} KZ cada uno.",
  "proposalMissing": "🍃 Esta propuesta ya no existe o fue eliminada.",
  "wrongGuild": "🏮 Esta propuesta pertenece a otro servidor.",
  "notParticipant": "🏮 {user}, esta transferencia no es tuya. Solo {sender} y {recipient} pueden aceptarla o rechazarla.",
  "proposalClosed": "🍃 Esta propuesta ya está cerrada.",
  "proposalExpired": "⏳ Esta propuesta ha caducado y se ha cancelado.",
  "alreadyAnswered": "🍃 Esta propuesta ya fue respondida o cerrada.",
  "alreadyAnsweredOpen": "🍃 Esta propuesta ya fue respondida o ha caducado. Inténtalo de nuevo si sigue abierta.",
  "acceptanceRemoved": "🌸 Se ha retirado tu aceptación. Puedes volver a aceptarla mientras la propuesta siga abierta.",
  "acceptanceRegistered": "🌸 Tu aceptación ha sido registrada. Pulsa de nuevo para retirarla.",
  "processing": "🌙 Hemos recibido ambas confirmaciones. Yukina está completando el acuerdo.",
  "transferInsufficient": "🍃 **Yukina Pay · Propuesta cancelada**\n\n{sender} y {recipient}, el saldo disponible cambió antes de la confirmación final. No se transfirió ninguna Kizuna.",
  "transferFailed": "🌙 **Yukina Pay · No se pudo completar**\n\n{sender} y {recipient}, la base de datos no confirmó la transferencia. La propuesta se ha cerrado.",
  "transferFailedEphemeral": "🌙 No se pudo completar la transferencia. No se conservó ninguna operación parcial.",
  "transactionCompleted": "🌸 **Transacción completada**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} transfirió **{amount}** a {recipient}.",
  "balanceLine": "💴 **Saldo de {user}:** {balance} KZ · puesto #{rank}",
  "transferSuccess": "🌸 Transferencia completada correctamente.",
  "processFailed": "🌙 No se pudo procesar esta propuesta ahora. Inténtalo de nuevo en breve.",
  "notGuild": "🌸 Yukina Pay solo se puede usar dentro de un servidor.",
  "invalidRecipients": "🏮 Menciona a uno o más miembros válidos. No puedes enviarte Kizunas a ti mismo, a bots ni repetir destinatarios.",
  "noMembers": "🏮 Ninguno de los destinatarios indicados es miembro de este servidor.",
  "invalidAmount": "💴 Cantidad no válida. Usa 1500, 1.5k, 2m, 3b, 1t, all o half.",
  "totalTooHigh": "💴 El importe total es demasiado alto. Reduce la cantidad o el número de destinatarios.",
  "noneCreated": "🌙 No se pudo publicar ninguna propuesta. Inténtalo de nuevo.",
  "createFailed": "🌙 No se pudieron iniciar las transferencias. Comprueba la conexión con la base de datos e inténtalo de nuevo.",
  "created": "🌸 Se crearon correctamente {count} propuesta(s) de transferencia.",
  "invalidDuration": "⏳ Duración no válida. Usa 30s, 5m, 1h o 1d (máximo 7 días)."
});
Object.assign(overrides["fr-FR"] ||= {}, {
  "insufficientBalance": "🌸 {sender}, votre solde de Kizunas est insuffisant pour lancer ce transfert.\n\n💴 **Nécessaire :** {total} KZ\n💰 **Votre solde :** {available} KZ\n🏮 **Manquant :** {missing} KZ\n\n{count} destinataire(s), à raison de {amount} KZ chacun.",
  "proposalMissing": "🍃 Cette proposition n’existe plus ou a été supprimée.",
  "wrongGuild": "🏮 Cette proposition appartient à un autre serveur.",
  "notParticipant": "🏮 {user}, ce transfert ne vous appartient pas. Seuls {sender} et {recipient} peuvent l’accepter ou le refuser.",
  "proposalClosed": "🍃 Cette proposition est déjà clôturée.",
  "proposalExpired": "⏳ Cette proposition a expiré et a été annulée.",
  "alreadyAnswered": "🍃 Cette proposition a déjà reçu une réponse ou a été clôturée.",
  "alreadyAnsweredOpen": "🍃 Cette proposition a déjà reçu une réponse ou a expiré. Réessayez si elle est toujours ouverte.",
  "acceptanceRemoved": "🌸 Votre acceptation a été retirée. Vous pouvez accepter à nouveau tant que la proposition reste ouverte.",
  "acceptanceRegistered": "🌸 Votre acceptation a été enregistrée. Cliquez à nouveau pour la retirer.",
  "processing": "🌙 Les deux confirmations ont été reçues. Yukina finalise l’accord.",
  "transferInsufficient": "🍃 **Yukina Pay · Proposition annulée**\n\n{sender} et {recipient}, le solde disponible a changé avant la confirmation finale. Aucune Kizuna n’a été transférée.",
  "transferFailed": "🌙 **Yukina Pay · Impossible de terminer**\n\n{sender} et {recipient}, la base de données n’a pas confirmé le transfert. La proposition a été clôturée.",
  "transferFailedEphemeral": "🌙 Impossible de terminer le transfert. Aucune opération partielle n’a été conservée.",
  "transactionCompleted": "🌸 **Transaction terminée**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} a transféré **{amount}** à {recipient}.",
  "balanceLine": "💴 **Solde de {user} :** {balance} KZ · rang #{rank}",
  "transferSuccess": "🌸 Transfert effectué avec succès.",
  "processFailed": "🌙 Impossible de traiter cette proposition pour le moment. Réessayez bientôt.",
  "notGuild": "🌸 Yukina Pay ne peut être utilisé que dans un serveur.",
  "invalidRecipients": "🏮 Mentionnez un ou plusieurs membres valides. Vous ne pouvez pas vous envoyer des Kizunas, en envoyer à des bots ou répéter un destinataire.",
  "noMembers": "🏮 Aucun des destinataires indiqués n’est membre de ce serveur.",
  "invalidAmount": "💴 Montant invalide. Utilisez 1500, 1.5k, 2m, 3b, 1t, all ou half.",
  "totalTooHigh": "💴 Le montant total est trop élevé. Réduisez le montant ou le nombre de destinataires.",
  "noneCreated": "🌙 Aucune proposition n’a pu être publiée. Réessayez.",
  "createFailed": "🌙 Impossible de lancer les transferts pour le moment. Vérifiez la connexion à la base de données et réessayez.",
  "created": "🌸 {count} proposition(s) de transfert créée(s) avec succès.",
  "invalidDuration": "⏳ Durée invalide. Utilisez 30s, 5m, 1h ou 1d (maximum 7 jours)."
});
Object.assign(overrides["ja-JP"] ||= {}, {
  "insufficientBalance": "🌸 {sender}、送金に必要なキズナが不足しています。\n\n💴 **必要額:** {total} KZ\n💰 **残高:** {available} KZ\n🏮 **不足額:** {missing} KZ\n\n{count}人にそれぞれ{amount} KZを送金します。",
  "proposalMissing": "🍃 この提案は存在しないか、削除されています。",
  "wrongGuild": "🏮 この提案は別のサーバーに属しています。",
  "notParticipant": "🏮 {user}、この送金の当事者ではありません。承認または拒否できるのは{sender}と{recipient}のみです。",
  "proposalClosed": "🍃 この提案はすでに終了しています。",
  "proposalExpired": "⏳ この提案は期限切れとなり、キャンセルされました。",
  "alreadyAnswered": "🍃 この提案にはすでに回答済みか、終了しています。",
  "alreadyAnsweredOpen": "🍃 この提案には回答済みか、期限が切れています。まだ有効な場合はもう一度お試しください。",
  "acceptanceRemoved": "🌸 承認を取り消しました。提案が有効な間は再度承認できます。",
  "acceptanceRegistered": "🌸 承認を登録しました。もう一度クリックすると取り消せます。",
  "processing": "🌙 両者の承認を受け取りました。Yukinaが取引を完了しています。",
  "transferInsufficient": "🍃 **Yukina Pay · 提案キャンセル**\n\n{sender}、{recipient}、最終承認前に残高が変更されました。キズナは送金されていません。",
  "transferFailed": "🌙 **Yukina Pay · 完了できません**\n\n{sender}、{recipient}、データベースで送金を確認できませんでした。提案は終了しました。",
  "transferFailedEphemeral": "🌙 送金を完了できませんでした。途中までの処理は保持されていません。",
  "transactionCompleted": "🌸 **取引完了**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} が {recipient} に **{amount}** を送金しました。",
  "balanceLine": "💴 **{user} の残高:** {balance} KZ · 順位 #{rank}",
  "transferSuccess": "🌸 送金が正常に完了しました。",
  "processFailed": "🌙 現在この提案を処理できません。しばらくしてから再試行してください。",
  "notGuild": "🌸 Yukina Payはサーバー内でのみ使用できます。",
  "invalidRecipients": "🏮 有効なサーバーメンバーを1人以上メンションしてください。自分自身、Bot、同じ相手への重複送金はできません。",
  "noMembers": "🏮 指定された受取人はこのサーバーのメンバーではありません。",
  "invalidAmount": "💴 金額が無効です。1500、1.5k、2m、3b、1t、all、halfのいずれかを入力してください。",
  "totalTooHigh": "💴 合計金額が大きすぎます。金額または受取人数を減らしてください。",
  "noneCreated": "🌙 提案を投稿できませんでした。もう一度お試しください。",
  "createFailed": "🌙 現在送金を開始できません。データベース接続を確認して再試行してください。",
  "created": "🌸 送金提案を{count}件作成しました。",
  "invalidDuration": "⏳ 期間が無効です。30s、5m、1h、1dを使用してください（最大7日）。"
});

// Cobertura manual ampliada para coreano e chinês simplificado/tradicional.
Object.assign(overrides["ko-KR"] ||= {}, {
  "insufficientBalance": "🌸 {sender}님, 송금에 필요한 키즈나가 부족합니다.\n\n💴 **필요 금액:** {total} KZ\n💰 **보유 잔액:** {available} KZ\n🏮 **부족 금액:** {missing} KZ\n\n수신자 {count}명에게 각각 {amount} KZ를 보냅니다.",
  "proposalMissing": "🍃 이 제안은 더 이상 존재하지 않거나 삭제되었습니다.",
  "wrongGuild": "🏮 이 제안은 다른 서버에 속해 있습니다.",
  "notParticipant": "🏮 {user}님, 이 송금의 당사자가 아닙니다. {sender}님과 {recipient}님만 수락하거나 거절할 수 있습니다.",
  "proposalClosed": "🍃 이 제안은 이미 종료되었습니다.",
  "proposalExpired": "⏳ 제안 시간이 만료되어 취소되었습니다.",
  "alreadyAnswered": "🍃 이 제안은 이미 응답되었거나 종료되었습니다.",
  "alreadyAnsweredOpen": "🍃 이미 응답했거나 제안이 만료되었습니다. 아직 열려 있다면 다시 시도하세요.",
  "acceptanceRemoved": "🌸 수락을 취소했습니다. 제안이 열려 있는 동안 다시 수락할 수 있습니다.",
  "acceptanceRegistered": "🌸 수락이 등록되었습니다. 다시 클릭하면 취소할 수 있습니다.",
  "processing": "🌙 양쪽의 확인을 받았습니다. Yukina가 거래를 완료하고 있습니다.",
  "transferInsufficient": "🍃 **Yukina Pay · 제안 취소**\n\n{sender}님과 {recipient}님, 최종 확인 전에 잔액이 변경되었습니다. 키즈나는 송금되지 않았습니다.",
  "transferFailed": "🌙 **Yukina Pay · 완료할 수 없음**\n\n{sender}님과 {recipient}님, 데이터베이스에서 송금이 확인되지 않았습니다. 제안이 종료되었습니다.",
  "transferFailedEphemeral": "🌙 송금을 완료할 수 없습니다. 일부 작업은 반영되지 않았습니다.",
  "transactionCompleted": "🌸 **거래 완료**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender}님이 {recipient}님에게 **{amount}**을 송금했습니다.",
  "balanceLine": "💴 **{user}님의 잔액:** {balance} KZ · 순위 #{rank}",
  "transferSuccess": "🌸 송금이 성공적으로 완료되었습니다.",
  "processFailed": "🌙 지금은 제안을 처리할 수 없습니다. 잠시 후 다시 시도하세요.",
  "notGuild": "🌸 Yukina Pay는 서버 안에서만 사용할 수 있습니다.",
  "invalidRecipients": "🏮 유효한 서버 멤버를 한 명 이상 멘션하세요. 자신, 봇 또는 중복 수신자에게 보낼 수 없습니다.",
  "noMembers": "🏮 지정한 수신자 중 이 서버의 멤버가 없습니다.",
  "invalidAmount": "💴 금액이 올바르지 않습니다. 1500, 1.5k, 2m, 3b, 1t, all 또는 half를 사용하세요.",
  "totalTooHigh": "💴 총 송금액이 너무 큽니다. 금액이나 수신자 수를 줄이세요.",
  "noneCreated": "🌙 제안을 게시하지 못했습니다. 다시 시도하세요.",
  "createFailed": "🌙 지금은 송금을 시작할 수 없습니다. 데이터베이스 연결을 확인하고 다시 시도하세요.",
  "created": "🌸 송금 제안 {count}개가 생성되었습니다.",
  "invalidDuration": "⏳ 기간이 올바르지 않습니다. 30s, 5m, 1h 또는 1d를 사용하세요(최대 7일)."
});
Object.assign(overrides["zh-CN"] ||= {}, {
  "insufficientBalance": "🌸 {sender}，你的绊币余额不足，无法发起转账。\n\n💴 **所需金额：** {total} KZ\n💰 **当前余额：** {available} KZ\n🏮 **还差：** {missing} KZ\n\n共向 {count} 位收款人各转账 {amount} KZ。",
  "proposalMissing": "🍃 此提议已不存在或已被删除。",
  "wrongGuild": "🏮 此提议属于另一个服务器。",
  "notParticipant": "🏮 {user}，这笔转账与你无关。只有 {sender} 和 {recipient} 可以接受或拒绝。",
  "proposalClosed": "🍃 此提议已经结束。",
  "proposalExpired": "⏳ 此提议已过期并取消。",
  "alreadyAnswered": "🍃 此提议已被回复或关闭。",
  "alreadyAnsweredOpen": "🍃 此提议已被回复或已过期。如果仍然有效，请重试。",
  "acceptanceRemoved": "🌸 已撤回你的接受确认。提议开放期间可以再次确认。",
  "acceptanceRegistered": "🌸 已记录你的接受确认。再次点击即可撤回。",
  "processing": "🌙 双方确认均已收到，Yukina 正在完成交易。",
  "transferInsufficient": "🍃 **Yukina Pay · 提议已取消**\n\n{sender} 和 {recipient}，最终确认前可用余额发生了变化。没有绊币被转出。",
  "transferFailed": "🌙 **Yukina Pay · 无法完成**\n\n{sender} 和 {recipient}，数据库未能确认转账，提议已关闭。",
  "transferFailedEphemeral": "🌙 无法完成转账，未保留任何部分操作。",
  "transactionCompleted": "🌸 **交易完成**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} 已向 {recipient} 转账 **{amount}**。",
  "balanceLine": "💴 **{user} 的余额：** {balance} KZ · 排名 #{rank}",
  "transferSuccess": "🌸 转账成功完成。",
  "processFailed": "🌙 目前无法处理此提议，请稍后重试。",
  "notGuild": "🌸 Yukina Pay 只能在服务器内使用。",
  "invalidRecipients": "🏮 请提及一位或多位有效的服务器成员。不能向自己、机器人或重复的收款人转账。",
  "noMembers": "🏮 所列收款人都不是此服务器的成员。",
  "invalidAmount": "💴 金额无效。请使用 1500、1.5k、2m、3b、1t、all 或 half。",
  "totalTooHigh": "💴 转账总额过高，请减少金额或收款人数。",
  "noneCreated": "🌙 无法发布任何转账提议，请重试。",
  "createFailed": "🌙 目前无法发起转账。请检查数据库连接后重试。",
  "created": "🌸 已成功创建 {count} 个转账提议。",
  "invalidDuration": "⏳ 时长无效。请使用 30s、5m、1h 或 1d（最长 7 天）。"
});
Object.assign(overrides["zh-TW"] ||= {}, {
  "insufficientBalance": "🌸 {sender}，你的羈絆幣餘額不足，無法發起轉帳。\n\n💴 **所需金額：** {total} KZ\n💰 **目前餘額：** {available} KZ\n🏮 **還差：** {missing} KZ\n\n共向 {count} 位收款人各轉帳 {amount} KZ。",
  "proposalMissing": "🍃 此提議已不存在或已遭刪除。",
  "wrongGuild": "🏮 此提議屬於另一個伺服器。",
  "notParticipant": "🏮 {user}，這筆轉帳與你無關。只有 {sender} 和 {recipient} 可以接受或拒絕。",
  "proposalClosed": "🍃 此提議已經結束。",
  "proposalExpired": "⏳ 此提議已過期並取消。",
  "alreadyAnswered": "🍃 此提議已被回覆或關閉。",
  "alreadyAnsweredOpen": "🍃 此提議已被回覆或已過期。如果仍然有效，請重試。",
  "acceptanceRemoved": "🌸 已撤回你的接受確認。提議開放期間可以再次確認。",
  "acceptanceRegistered": "🌸 已記錄你的接受確認。再次點擊即可撤回。",
  "processing": "🌙 雙方確認均已收到，Yukina 正在完成交易。",
  "transferInsufficient": "🍃 **Yukina Pay · 提議已取消**\n\n{sender} 和 {recipient}，最終確認前可用餘額發生了變化。沒有羈絆幣被轉出。",
  "transferFailed": "🌙 **Yukina Pay · 無法完成**\n\n{sender} 和 {recipient}，資料庫未能確認轉帳，提議已關閉。",
  "transferFailedEphemeral": "🌙 無法完成轉帳，未保留任何部分操作。",
  "transactionCompleted": "🌸 **交易完成**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} 已向 {recipient} 轉帳 **{amount}**。",
  "balanceLine": "💴 **{user} 的餘額：** {balance} KZ · 排名 #{rank}",
  "transferSuccess": "🌸 轉帳成功完成。",
  "processFailed": "🌙 目前無法處理此提議，請稍後再試。",
  "notGuild": "🌸 Yukina Pay 只能在伺服器內使用。",
  "invalidRecipients": "🏮 請標註一位或多位有效的伺服器成員。不能轉給自己、機器人或重複的收款人。",
  "noMembers": "🏮 所列收款人都不是此伺服器的成員。",
  "invalidAmount": "💴 金額無效。請使用 1500、1.5k、2m、3b、1t、all 或 half。",
  "totalTooHigh": "💴 轉帳總額過高，請減少金額或收款人數。",
  "noneCreated": "🌙 無法發布任何轉帳提議，請重試。",
  "createFailed": "🌙 目前無法發起轉帳。請檢查資料庫連線後重試。",
  "created": "🌸 已成功建立 {count} 個轉帳提議。",
  "invalidDuration": "⏳ 時長無效。請使用 30s、5m、1h 或 1d（最長 7 天）。"
});

// Traduções manuais completas adicionais: russo, árabe, hindi e bengali.
Object.assign(overrides["ru-RU"] ||= {}, {
  "proposalTitle": "# 💸 Перевод Kizunas",
  "insufficientBalance": "🌸 {sender}, у вас недостаточно кидзун для перевода.\n\n💴 **Нужно:** {total} KZ\n💰 **Баланс:** {available} KZ\n🏮 **Не хватает:** {missing} KZ\n\nПолучателей: {count}, каждому по {amount} KZ.",
  "proposalMissing": "🍃 Это предложение больше не существует или удалено.",
  "wrongGuild": "🏮 Это предложение относится к другому серверу.",
  "notParticipant": "🏮 {user}, вы не участвуете в этом переводе. Принять или отклонить его могут только {sender} и {recipient}.",
  "proposalClosed": "🍃 Предложение уже закрыто.",
  "proposalExpired": "⏳ Срок предложения истёк, оно отменено.",
  "alreadyAnswered": "🍃 На это предложение уже ответили или оно закрыто.",
  "alreadyAnsweredOpen": "🍃 На предложение уже ответили или срок истёк. Повторите попытку, если оно ещё открыто.",
  "acceptanceRemoved": "🌸 Ваше подтверждение отменено. Пока предложение открыто, вы можете подтвердить его снова.",
  "acceptanceRegistered": "🌸 Ваше подтверждение записано. Нажмите ещё раз, чтобы отменить его.",
  "processing": "🌙 Оба подтверждения получены. Yukina завершает сделку.",
  "transferInsufficient": "🍃 **Yukina Pay · Предложение отменено**\n\n{sender} и {recipient}, доступный баланс изменился до окончательного подтверждения. Кидзуны не переведены.",
  "transferFailed": "🌙 **Yukina Pay · Не удалось завершить**\n\n{sender} и {recipient}, база данных не подтвердила перевод. Предложение закрыто.",
  "transferFailedEphemeral": "🌙 Не удалось завершить перевод. Частичные изменения не сохранены.",
  "transactionCompleted": "🌸 **Перевод завершён**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} перевёл(а) **{amount}** пользователю {recipient}.",
  "balanceLine": "💴 **Баланс {user}:** {balance} KZ · место #{rank}",
  "transferSuccess": "🌸 Перевод успешно завершён.",
  "processFailed": "🌙 Сейчас не удалось обработать предложение. Попробуйте позже.",
  "notGuild": "🌸 Yukina Pay можно использовать только на сервере.",
  "invalidRecipients": "🏮 Укажите одного или нескольких участников сервера. Нельзя отправлять себе, ботам или повторно одному получателю.",
  "noMembers": "🏮 Ни один из указанных получателей не является участником этого сервера.",
  "invalidAmount": "💴 Неверная сумма. Используйте 1500, 1.5k, 2m, 3b, 1t, all или half.",
  "totalTooHigh": "💴 Общая сумма слишком велика. Уменьшите сумму или количество получателей.",
  "noneCreated": "🌙 Не удалось опубликовать ни одного предложения. Попробуйте снова.",
  "createFailed": "🌙 Не удалось начать переводы. Проверьте подключение к базе данных и повторите попытку.",
  "created": "🌸 Создано предложений перевода: {count}.",
  "invalidDuration": "⏳ Неверный срок. Используйте 30s, 5m, 1h или 1d (максимум 7 дней)."
});
Object.assign(overrides["ar-SA"] ||= {}, {
  "proposalTitle": "# 💸 تحويل الكيزونا",
  "insufficientBalance": "🌸 {sender}، رصيدك من الكيزونا غير كافٍ لبدء التحويل.\n\n💴 **المطلوب:** {total} KZ\n💰 **رصيدك:** {available} KZ\n🏮 **المتبقي:** {missing} KZ\n\nعدد المستلمين {count}، ولكل منهم {amount} KZ.",
  "proposalMissing": "🍃 هذا العرض لم يعد موجودًا أو تمت إزالته.",
  "wrongGuild": "🏮 هذا العرض تابع لخادم آخر.",
  "notParticipant": "🏮 {user}، لست طرفًا في هذا التحويل. يمكن لـ {sender} و{recipient} فقط قبوله أو رفضه.",
  "proposalClosed": "🍃 تم إغلاق هذا العرض بالفعل.",
  "proposalExpired": "⏳ انتهت صلاحية العرض وتم إلغاؤه.",
  "alreadyAnswered": "🍃 تمت الإجابة عن هذا العرض أو إغلاقه بالفعل.",
  "alreadyAnsweredOpen": "🍃 تمت الإجابة عن هذا العرض أو انتهت صلاحيته. حاول مجددًا إن كان لا يزال مفتوحًا.",
  "acceptanceRemoved": "🌸 تمت إزالة موافقتك. يمكنك الموافقة مجددًا ما دام العرض مفتوحًا.",
  "acceptanceRegistered": "🌸 تم تسجيل موافقتك. اضغط مرة أخرى لإزالتها.",
  "processing": "🌙 تم استلام التأكيدين. تعمل Yukina على إتمام الاتفاق.",
  "transferInsufficient": "🍃 **Yukina Pay · تم إلغاء العرض**\n\n{sender} و{recipient}، تغيّر الرصيد المتاح قبل التأكيد النهائي. لم يتم تحويل أي كيزونا.",
  "transferFailed": "🌙 **Yukina Pay · تعذّر الإكمال**\n\n{sender} و{recipient}، لم تؤكد قاعدة البيانات التحويل. تم إغلاق العرض.",
  "transferFailedEphemeral": "🌙 تعذّر إكمال التحويل. لم يتم الاحتفاظ بأي عملية جزئية.",
  "transactionCompleted": "🌸 **اكتملت المعاملة**",
  "transactionLine": "・<:1000008462:1572808081027637319> حوّل {sender} مبلغ **{amount}** إلى {recipient}.",
  "balanceLine": "💴 **رصيد {user}:** {balance} KZ · الترتيب #{rank}",
  "transferSuccess": "🌸 اكتمل التحويل بنجاح.",
  "processFailed": "🌙 تعذّرت معالجة هذا العرض الآن. حاول مجددًا بعد قليل.",
  "notGuild": "🌸 لا يمكن استخدام Yukina Pay إلا داخل خادم.",
  "invalidRecipients": "🏮 اذكر عضوًا صالحًا واحدًا أو أكثر. لا يمكنك الإرسال إلى نفسك أو الروبوتات أو تكرار المستلم.",
  "noMembers": "🏮 لا يوجد أي من المستلمين المذكورين ضمن أعضاء هذا الخادم.",
  "invalidAmount": "💴 مبلغ غير صالح. استخدم 1500 أو 1.5k أو 2m أو 3b أو 1t أو all أو half.",
  "totalTooHigh": "💴 إجمالي التحويل مرتفع جدًا. قلّل المبلغ أو عدد المستلمين.",
  "noneCreated": "🌙 تعذّر نشر أي عرض. حاول مرة أخرى.",
  "createFailed": "🌙 تعذّر بدء التحويلات الآن. تحقق من اتصال قاعدة البيانات وحاول مجددًا.",
  "created": "🌸 تم إنشاء {count} من عروض التحويل بنجاح.",
  "invalidDuration": "⏳ مدة غير صالحة. استخدم 30s أو 5m أو 1h أو 1d (بحد أقصى 7 أيام)."
});
Object.assign(overrides["hi-IN"] ||= {}, {
  "proposalTitle": "# 💸 किज़ुना भुगतान",
  "insufficientBalance": "🌸 {sender}, इस ट्रांसफ़र के लिए आपके पास पर्याप्त किज़ुना नहीं हैं।\n\n💴 **ज़रूरी:** {total} KZ\n💰 **आपका बैलेंस:** {available} KZ\n🏮 **कम हैं:** {missing} KZ\n\n{count} प्राप्तकर्ता, प्रत्येक को {amount} KZ।",
  "proposalMissing": "🍃 यह प्रस्ताव अब मौजूद नहीं है या हटा दिया गया है।",
  "wrongGuild": "🏮 यह प्रस्ताव किसी दूसरे सर्वर का है।",
  "notParticipant": "🏮 {user}, आप इस ट्रांसफ़र के पक्षकार नहीं हैं। केवल {sender} और {recipient} इसे स्वीकार या अस्वीकार कर सकते हैं।",
  "proposalClosed": "🍃 यह प्रस्ताव पहले ही बंद हो चुका है।",
  "proposalExpired": "⏳ प्रस्ताव की समय-सीमा समाप्त हो गई और इसे रद्द कर दिया गया।",
  "alreadyAnswered": "🍃 इस प्रस्ताव का जवाब पहले ही दिया जा चुका है या यह बंद है।",
  "alreadyAnsweredOpen": "🍃 इस प्रस्ताव का जवाब दिया जा चुका है या यह समाप्त हो गया है। खुला होने पर फिर कोशिश करें।",
  "acceptanceRemoved": "🌸 आपकी स्वीकृति हटा दी गई है। प्रस्ताव खुला रहने तक आप फिर स्वीकार कर सकते हैं।",
  "acceptanceRegistered": "🌸 आपकी स्वीकृति दर्ज हो गई है। हटाने के लिए दोबारा क्लिक करें।",
  "processing": "🌙 दोनों पुष्टियाँ मिल गई हैं। Yukina लेनदेन पूरा कर रही है।",
  "transferInsufficient": "🍃 **Yukina Pay · प्रस्ताव रद्द**\n\n{sender} और {recipient}, अंतिम पुष्टि से पहले उपलब्ध बैलेंस बदल गया। कोई किज़ुना ट्रांसफ़र नहीं हुआ।",
  "transferFailed": "🌙 **Yukina Pay · पूरा नहीं हो सका**\n\n{sender} और {recipient}, डेटाबेस ने ट्रांसफ़र की पुष्टि नहीं की। प्रस्ताव बंद कर दिया गया।",
  "transferFailedEphemeral": "🌙 ट्रांसफ़र पूरा नहीं हो सका। कोई अधूरा बदलाव सुरक्षित नहीं रखा गया।",
  "transactionCompleted": "🌸 **लेनदेन पूरा**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} ने {recipient} को **{amount}** भेजे।",
  "balanceLine": "💴 **{user} का बैलेंस:** {balance} KZ · रैंक #{rank}",
  "transferSuccess": "🌸 ट्रांसफ़र सफलतापूर्वक पूरा हुआ।",
  "processFailed": "🌙 अभी इस प्रस्ताव को संसाधित नहीं कर सके। थोड़ी देर बाद फिर कोशिश करें।",
  "notGuild": "🌸 Yukina Pay केवल सर्वर के अंदर इस्तेमाल किया जा सकता है।",
  "invalidRecipients": "🏮 एक या अधिक मान्य सर्वर सदस्यों को मेंशन करें। खुद को, बॉट्स को या एक ही व्यक्ति को बार-बार नहीं भेज सकते।",
  "noMembers": "🏮 बताए गए प्राप्तकर्ताओं में से कोई भी इस सर्वर का सदस्य नहीं है।",
  "invalidAmount": "💴 अमान्य राशि। 1500, 1.5k, 2m, 3b, 1t, all या half इस्तेमाल करें।",
  "totalTooHigh": "💴 कुल राशि बहुत अधिक है। राशि या प्राप्तकर्ताओं की संख्या कम करें।",
  "noneCreated": "🌙 कोई प्रस्ताव प्रकाशित नहीं हो सका। फिर कोशिश करें।",
  "createFailed": "🌙 अभी ट्रांसफ़र शुरू नहीं कर सके। डेटाबेस कनेक्शन जाँचकर फिर कोशिश करें।",
  "created": "🌸 {count} ट्रांसफ़र प्रस्ताव सफलतापूर्वक बनाए गए।",
  "invalidDuration": "⏳ अमान्य अवधि। 30s, 5m, 1h या 1d इस्तेमाल करें (अधिकतम 7 दिन)।"
});
Object.assign(overrides["bn-IN"] ||= {}, {
  "proposalTitle": "# 💸 কিজুনা পেমেন্ট",
  "insufficientBalance": "🌸 {sender}, এই স্থানান্তর শুরু করার জন্য আপনার পর্যাপ্ত কিজুনা নেই।\n\n💴 **প্রয়োজন:** {total} KZ\n💰 **আপনার ব্যালেন্স:** {available} KZ\n🏮 **ঘাটতি:** {missing} KZ\n\n{count} জন প্রাপক, প্রত্যেকে {amount} KZ।",
  "proposalMissing": "🍃 এই প্রস্তাবটি আর নেই বা মুছে ফেলা হয়েছে।",
  "wrongGuild": "🏮 এই প্রস্তাবটি অন্য একটি সার্ভারের।",
  "notParticipant": "🏮 {user}, আপনি এই স্থানান্তরের পক্ষ নন। শুধু {sender} এবং {recipient} এটি গ্রহণ বা প্রত্যাখ্যান করতে পারবেন।",
  "proposalClosed": "🍃 এই প্রস্তাবটি ইতিমধ্যে বন্ধ হয়েছে।",
  "proposalExpired": "⏳ প্রস্তাবের সময় শেষ হয়েছে এবং এটি বাতিল করা হয়েছে।",
  "alreadyAnswered": "🍃 এই প্রস্তাবের উত্তর দেওয়া হয়েছে বা এটি বন্ধ হয়েছে।",
  "alreadyAnsweredOpen": "🍃 এই প্রস্তাবের উত্তর দেওয়া হয়েছে বা সময় শেষ হয়েছে। খোলা থাকলে আবার চেষ্টা করুন।",
  "acceptanceRemoved": "🌸 আপনার সম্মতি সরানো হয়েছে। প্রস্তাব খোলা থাকলে আবার সম্মতি দিতে পারবেন।",
  "acceptanceRegistered": "🌸 আপনার সম্মতি নথিভুক্ত হয়েছে। সরাতে আবার ক্লিক করুন।",
  "processing": "🌙 উভয়ের সম্মতি পাওয়া গেছে। Yukina চুক্তিটি সম্পন্ন করছে।",
  "transferInsufficient": "🍃 **Yukina Pay · প্রস্তাব বাতিল**\n\n{sender} এবং {recipient}, চূড়ান্ত সম্মতির আগে উপলব্ধ ব্যালেন্স বদলে গেছে। কোনো কিজুনা স্থানান্তর হয়নি।",
  "transferFailed": "🌙 **Yukina Pay · সম্পন্ন করা যায়নি**\n\n{sender} এবং {recipient}, ডেটাবেস স্থানান্তর নিশ্চিত করেনি। প্রস্তাবটি বন্ধ করা হয়েছে।",
  "transferFailedEphemeral": "🌙 স্থানান্তর সম্পন্ন করা যায়নি। কোনো আংশিক পরিবর্তন রাখা হয়নি।",
  "transactionCompleted": "🌸 **লেনদেন সম্পন্ন**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} {recipient}-কে **{amount}** পাঠিয়েছেন।",
  "balanceLine": "💴 **{user}-এর ব্যালেন্স:** {balance} KZ · র‍্যাঙ্ক #{rank}",
  "transferSuccess": "🌸 স্থানান্তর সফলভাবে সম্পন্ন হয়েছে।",
  "processFailed": "🌙 এখন এই প্রস্তাব প্রক্রিয়া করা যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  "notGuild": "🌸 Yukina Pay শুধু সার্ভারের ভেতরে ব্যবহার করা যায়।",
  "invalidRecipients": "এক বা একাধিক বৈধ সার্ভার সদস্যকে মেনশন করুন। নিজেকে, বটকে বা একই প্রাপককে বারবার পাঠানো যাবে না।",
  "noMembers": "🏮 উল্লেখ করা প্রাপকদের কেউই এই সার্ভারের সদস্য নন।",
  "invalidAmount": "💴 অবৈধ পরিমাণ। 1500, 1.5k, 2m, 3b, 1t, all অথবা half ব্যবহার করুন।",
  "totalTooHigh": "💴 মোট পরিমাণ খুব বেশি। পরিমাণ বা প্রাপকের সংখ্যা কমান।",
  "noneCreated": "🌙 কোনো প্রস্তাব প্রকাশ করা যায়নি। আবার চেষ্টা করুন।",
  "createFailed": "🌙 এখন স্থানান্তর শুরু করা যাচ্ছে না। ডেটাবেস সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
  "created": "🌸 সফলভাবে {count}টি স্থানান্তর প্রস্তাব তৈরি হয়েছে।",
  "invalidDuration": "⏳ অবৈধ সময়সীমা। 30s, 5m, 1h অথবা 1d ব্যবহার করুন (সর্বোচ্চ ৭ দিন)।"
});

// Traduções manuais completas adicionais: neerlandês, polonês, turco e ucraniano.
Object.assign(overrides["nl-NL"] ||= {}, {
  "proposalTitle": "# 💸 Kizuna-betaling",
  "insufficientBalance": "🌸 {sender}, je hebt niet genoeg Kizunas voor deze overboeking.\n\n💴 **Nodig:** {total} KZ\n💰 **Je saldo:** {available} KZ\n🏮 **Tekort:** {missing} KZ\n\n{count} ontvanger(s), ieder {amount} KZ.",
  "proposalMissing": "🍃 Dit voorstel bestaat niet meer of is verwijderd.",
  "wrongGuild": "🏮 Dit voorstel hoort bij een andere server.",
  "notParticipant": "🏮 {user}, deze overboeking is niet van jou. Alleen {sender} en {recipient} kunnen deze accepteren of weigeren.",
  "proposalClosed": "🍃 Dit voorstel is al gesloten.",
  "proposalExpired": "⏳ Dit voorstel is verlopen en geannuleerd.",
  "alreadyAnswered": "🍃 Dit voorstel is al beantwoord of gesloten.",
  "alreadyAnsweredOpen": "🍃 Dit voorstel is al beantwoord of verlopen. Probeer het opnieuw als het nog open is.",
  "acceptanceRemoved": "🌸 Je bevestiging is ingetrokken. Je kunt opnieuw accepteren zolang het voorstel openstaat.",
  "acceptanceRegistered": "🌸 Je bevestiging is geregistreerd. Klik opnieuw om deze te verwijderen.",
  "processing": "🌙 Beide bevestigingen zijn ontvangen. Yukina rondt de afspraak af.",
  "transferInsufficient": "🍃 **Yukina Pay · Voorstel geannuleerd**\n\n{sender} en {recipient}, het beschikbare saldo is gewijzigd vóór de definitieve bevestiging. Er zijn geen Kizunas overgemaakt.",
  "transferFailed": "🌙 **Yukina Pay · Voltooien mislukt**\n\n{sender} en {recipient}, de database heeft de overboeking niet bevestigd. Het voorstel is gesloten.",
  "transferFailedEphemeral": "🌙 De overboeking kon niet worden voltooid. Er is geen gedeeltelijke wijziging behouden.",
  "transactionCompleted": "🌸 **Transactie voltooid**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} heeft **{amount}** overgemaakt aan {recipient}.",
  "balanceLine": "💴 **Saldo van {user}:** {balance} KZ · rang #{rank}",
  "transferSuccess": "🌸 Overboeking succesvol voltooid.",
  "processFailed": "🌙 Dit voorstel kan nu niet worden verwerkt. Probeer het later opnieuw.",
  "notGuild": "🌸 Yukina Pay kan alleen binnen een server worden gebruikt.",
  "invalidRecipients": "🏮 Vermeld een of meer geldige serverleden. Je kunt niet naar jezelf, bots of dezelfde ontvanger meerdere keren sturen.",
  "noMembers": "🏮 Geen van de genoemde ontvangers is lid van deze server.",
  "invalidAmount": "💴 Ongeldig bedrag. Gebruik 1500, 1.5k, 2m, 3b, 1t, all of half.",
  "totalTooHigh": "💴 Het totaalbedrag is te hoog. Verlaag het bedrag of het aantal ontvangers.",
  "noneCreated": "🌙 Er kon geen voorstel worden geplaatst. Probeer het opnieuw.",
  "createFailed": "🌙 De overboekingen konden niet worden gestart. Controleer de databaseverbinding en probeer opnieuw.",
  "created": "🌸 {count} overboekingsvoorstel(len) succesvol aangemaakt.",
  "invalidDuration": "⏳ Ongeldige duur. Gebruik 30s, 5m, 1h of 1d (maximaal 7 dagen)."
});
Object.assign(overrides["pl-PL"] ||= {}, {
  "proposalTitle": "# 💸 Płatność Kizunas",
  "insufficientBalance": "🌸 {sender}, nie masz wystarczającej liczby Kizunas, aby rozpocząć przelew.\n\n💴 **Wymagane:** {total} KZ\n💰 **Twoje saldo:** {available} KZ\n🏮 **Brakuje:** {missing} KZ\n\nOdbiorcy: {count}, po {amount} KZ dla każdego.",
  "proposalMissing": "🍃 Ta propozycja już nie istnieje lub została usunięta.",
  "wrongGuild": "🏮 Ta propozycja należy do innego serwera.",
  "notParticipant": "🏮 {user}, ten przelew nie dotyczy Ciebie. Tylko {sender} i {recipient} mogą go zaakceptować lub odrzucić.",
  "proposalClosed": "🍃 Ta propozycja jest już zamknięta.",
  "proposalExpired": "⏳ Propozycja wygasła i została anulowana.",
  "alreadyAnswered": "🍃 Na tę propozycję już odpowiedziano lub została zamknięta.",
  "alreadyAnsweredOpen": "🍃 Na tę propozycję już odpowiedziano lub wygasła. Spróbuj ponownie, jeśli nadal jest otwarta.",
  "acceptanceRemoved": "🌸 Twoja akceptacja została cofnięta. Możesz zaakceptować ponownie, dopóki propozycja jest otwarta.",
  "acceptanceRegistered": "🌸 Twoja akceptacja została zapisana. Kliknij ponownie, aby ją cofnąć.",
  "processing": "🌙 Otrzymano obie akceptacje. Yukina finalizuje transakcję.",
  "transferInsufficient": "🍃 **Yukina Pay · Propozycja anulowana**\n\n{sender} i {recipient}, dostępne saldo zmieniło się przed ostatecznym potwierdzeniem. Nie przelano żadnych Kizunas.",
  "transferFailed": "🌙 **Yukina Pay · Nie udało się zakończyć**\n\n{sender} i {recipient}, baza danych nie potwierdziła przelewu. Propozycja została zamknięta.",
  "transferFailedEphemeral": "🌙 Nie udało się zakończyć przelewu. Nie zachowano częściowych zmian.",
  "transactionCompleted": "🌸 **Transakcja zakończona**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} przekazał(a) **{amount}** użytkownikowi {recipient}.",
  "balanceLine": "💴 **Saldo użytkownika {user}:** {balance} KZ · miejsce #{rank}",
  "transferSuccess": "🌸 Przelew zakończony pomyślnie.",
  "processFailed": "🌙 Nie można teraz przetworzyć tej propozycji. Spróbuj ponownie później.",
  "notGuild": "🌸 Yukina Pay można używać tylko na serwerze.",
  "invalidRecipients": "🏮 Oznacz jednego lub kilku prawidłowych członków serwera. Nie możesz wysłać środków sobie, botom ani wielokrotnie temu samemu odbiorcy.",
  "noMembers": "🏮 Żaden ze wskazanych odbiorców nie jest członkiem tego serwera.",
  "invalidAmount": "💴 Nieprawidłowa kwota. Użyj 1500, 1.5k, 2m, 3b, 1t, all lub half.",
  "totalTooHigh": "💴 Łączna kwota jest zbyt wysoka. Zmniejsz kwotę lub liczbę odbiorców.",
  "noneCreated": "🌙 Nie udało się opublikować żadnej propozycji. Spróbuj ponownie.",
  "createFailed": "🌙 Nie można teraz rozpocząć przelewów. Sprawdź połączenie z bazą danych i spróbuj ponownie.",
  "created": "🌸 Pomyślnie utworzono {count} propozycji przelewu.",
  "invalidDuration": "⏳ Nieprawidłowy czas. Użyj 30s, 5m, 1h lub 1d (maksymalnie 7 dni)."
});
Object.assign(overrides["tr-TR"] ||= {}, {
  "proposalTitle": "# 💸 Kizuna Ödemesi",
  "insufficientBalance": "🌸 {sender}, bu transferi başlatmak için yeterli Kizunan yok.\n\n💴 **Gerekli:** {total} KZ\n💰 **Bakiyen:** {available} KZ\n🏮 **Eksik:** {missing} KZ\n\n{count} alıcıya kişi başı {amount} KZ gönderilecek.",
  "proposalMissing": "🍃 Bu teklif artık mevcut değil veya silinmiş.",
  "wrongGuild": "🏮 Bu teklif başka bir sunucuya ait.",
  "notParticipant": "🏮 {user}, bu transferin tarafı değilsin. Yalnızca {sender} ve {recipient} kabul veya reddedebilir.",
  "proposalClosed": "🍃 Bu teklif zaten kapatılmış.",
  "proposalExpired": "⏳ Teklifin süresi doldu ve iptal edildi.",
  "alreadyAnswered": "🍃 Bu teklif zaten yanıtlandı veya kapatıldı.",
  "alreadyAnsweredOpen": "🍃 Bu teklif zaten yanıtlandı ya da süresi doldu. Hâlâ açıksa tekrar dene.",
  "acceptanceRemoved": "🌸 Onayın kaldırıldı. Teklif açık olduğu sürece yeniden kabul edebilirsin.",
  "acceptanceRegistered": "🌸 Onayın kaydedildi. Kaldırmak için tekrar tıkla.",
  "processing": "🌙 Her iki onay da alındı. Yukina anlaşmayı tamamlıyor.",
  "transferInsufficient": "🍃 **Yukina Pay · Teklif iptal edildi**\n\n{sender} ve {recipient}, son onaydan önce kullanılabilir bakiye değişti. Hiçbir Kizuna aktarılmadı.",
  "transferFailed": "🌙 **Yukina Pay · Tamamlanamadı**\n\n{sender} ve {recipient}, veritabanı transferi doğrulamadı. Teklif kapatıldı.",
  "transferFailedEphemeral": "🌙 Transfer tamamlanamadı. Kısmi işlem saklanmadı.",
  "transactionCompleted": "🌸 **İşlem tamamlandı**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender}, {recipient} kişisine **{amount}** aktardı.",
  "balanceLine": "💴 **{user} bakiyesi:** {balance} KZ · sıra #{rank}",
  "transferSuccess": "🌸 Transfer başarıyla tamamlandı.",
  "processFailed": "🌙 Bu teklif şu anda işlenemiyor. Biraz sonra tekrar dene.",
  "notGuild": "🌸 Yukina Pay yalnızca sunucu içinde kullanılabilir.",
  "invalidRecipients": "🏮 Bir veya daha fazla geçerli sunucu üyesini etiketle. Kendine, botlara veya aynı alıcıya birden fazla gönderim yapamazsın.",
  "noMembers": "🏮 Belirtilen alıcıların hiçbiri bu sunucunun üyesi değil.",
  "invalidAmount": "💴 Geçersiz tutar. 1500, 1.5k, 2m, 3b, 1t, all veya half kullan.",
  "totalTooHigh": "💴 Toplam tutar çok yüksek. Tutarı veya alıcı sayısını azalt.",
  "noneCreated": "🌙 Hiçbir teklif yayımlanamadı. Tekrar dene.",
  "createFailed": "🌙 Transferler şu anda başlatılamıyor. Veritabanı bağlantısını kontrol edip tekrar dene.",
  "created": "🌸 {count} transfer teklifi başarıyla oluşturuldu.",
  "invalidDuration": "⏳ Geçersiz süre. 30s, 5m, 1h veya 1d kullan (en fazla 7 gün)."
});
Object.assign(overrides["uk-UA"] ||= {}, {
  "proposalTitle": "# 💸 Переказ Kizunas",
  "insufficientBalance": "🌸 {sender}, у вас недостатньо кізун для цього переказу.\n\n💴 **Потрібно:** {total} KZ\n💰 **Ваш баланс:** {available} KZ\n🏮 **Не вистачає:** {missing} KZ\n\nОтримувачів: {count}, кожному по {amount} KZ.",
  "proposalMissing": "🍃 Ця пропозиція більше не існує або її видалено.",
  "wrongGuild": "🏮 Ця пропозиція належить іншому серверу.",
  "notParticipant": "🏮 {user}, ви не є учасником цього переказу. Прийняти або відхилити його можуть лише {sender} та {recipient}.",
  "proposalClosed": "🍃 Цю пропозицію вже закрито.",
  "proposalExpired": "⏳ Термін дії пропозиції минув, її скасовано.",
  "alreadyAnswered": "🍃 На цю пропозицію вже відповіли або її закрито.",
  "alreadyAnsweredOpen": "🍃 На пропозицію вже відповіли або її термін минув. Спробуйте ще раз, якщо вона відкрита.",
  "acceptanceRemoved": "🌸 Ваше підтвердження скасовано. Поки пропозиція відкрита, ви можете підтвердити її знову.",
  "acceptanceRegistered": "🌸 Ваше підтвердження збережено. Натисніть ще раз, щоб скасувати його.",
  "processing": "🌙 Обидва підтвердження отримано. Yukina завершує угоду.",
  "transferInsufficient": "🍃 **Yukina Pay · Пропозицію скасовано**\n\n{sender} та {recipient}, доступний баланс змінився до остаточного підтвердження. Кізуни не переказано.",
  "transferFailed": "🌙 **Yukina Pay · Не вдалося завершити**\n\n{sender} та {recipient}, база даних не підтвердила переказ. Пропозицію закрито.",
  "transferFailedEphemeral": "🌙 Не вдалося завершити переказ. Часткові зміни не збережено.",
  "transactionCompleted": "🌸 **Транзакцію завершено**",
  "transactionLine": "・<:1000008462:1572808081027637319> {sender} переказав(ла) **{amount}** користувачу {recipient}.",
  "balanceLine": "💴 **Баланс {user}:** {balance} KZ · місце #{rank}",
  "transferSuccess": "🌸 Переказ успішно завершено.",
  "processFailed": "🌙 Зараз не вдалося обробити цю пропозицію. Спробуйте пізніше.",
  "notGuild": "🌸 Yukina Pay можна використовувати лише на сервері.",
  "invalidRecipients": "🏮 Згадайте одного або кількох дійсних учасників сервера. Не можна надсилати собі, ботам або повторно одному отримувачу.",
  "noMembers": "🏮 Жоден із зазначених отримувачів не є учасником цього сервера.",
  "invalidAmount": "💴 Неправильна сума. Використовуйте 1500, 1.5k, 2m, 3b, 1t, all або half.",
  "totalTooHigh": "💴 Загальна сума завелика. Зменште суму або кількість отримувачів.",
  "noneCreated": "🌙 Не вдалося опублікувати жодної пропозиції. Спробуйте ще раз.",
  "createFailed": "🌙 Не вдалося розпочати перекази. Перевірте з’єднання з базою даних і повторіть спробу.",
  "created": "🌸 Успішно створено пропозицій переказу: {count}.",
  "invalidDuration": "⏳ Неправильна тривалість. Використовуйте 30s, 5m, 1h або 1d (максимум 7 днів)."
});
const LOCALES=Object.fromEntries(LANGS.map(l=>[l,{...base,...(overrides[l]||{})}]));
function getMessage(language,key,vars={}){const t=LOCALES[language]?.[key]||LOCALES["pt-BR"][key]||key;return String(t).replace(/\{([a-zA-Z0-9_]+)\}/g,(_,n)=>Object.prototype.hasOwnProperty.call(vars,n)?String(vars[n]):"");}
module.exports={LOCALES,getMessage};