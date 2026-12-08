"use strict";
const LANGS=["pt-BR","en-US","es-ES","fr-FR","ja-JP","de-DE","it-IT","ko-KR","zh-CN","zh-TW","ru-RU","ar-SA","hi-IN","bn-IN","nl-NL","pl-PL","tr-TR","uk-UA","vi-VN","th-TH","id-ID","ms-MY","sv-SE","da-DK","fi-FI"];
const base={
 unauthorized:"🌙 This command is reserved for Yukina administration.",
 invalid:"❄️ Invalid plan or duration.",
 success:"🌸 Plan assigned successfully!",
 user:"**User:** {user}",
 plan:"**Plan:** {plan}",
 duration:"**Duration:** {duration}",
 expires:"**Valid until:** {expires}",
 setupStarted:"❄️ Yukina started sending instructions to configure Automatic Drop.",
 setupFailed:"🫧 The plan was saved, but Automatic Drop setup could not be started. Make sure Yukina shares a server with the user and can create private channels.",
 dbError:"❄️ I couldn't save the plan to the database. Check the MongoDB connection and bot logs.",
 monthly:"30 days", annual:"365 days"
};
const T={
"pt-BR":{unauthorized:"🌙 Este comando é reservado à administração da Yukina.",invalid:"❄️ Plano ou duração inválidos.",success:"🌸 **Plano atribuído com sucesso!**",user:"**Usuário:** {user}",plan:"**Plano:** {plan}",duration:"**Duração:** {duration}",expires:"**Validade até:** {expires}",setupStarted:"❄️ A Yukina iniciou o envio das instruções para configurar o Drop Automático.",setupFailed:"🫧 O plano foi salvo, mas a configuração do Drop Automático não pôde ser iniciada. Verifique se a Yukina compartilha um servidor com o usuário e possui permissão para criar canais privados.",dbError:"❄️ Não consegui salvar o plano no banco de dados. Verifique a conexão do MongoDB e os logs do bot.",monthly:"30 dias",annual:"365 dias"},
"en-US":base,
"es-ES":{...base,unauthorized:"🌙 Este comando está reservado para la administración de Yukina.",invalid:"❄️ El plan o la duración no son válidos.",success:"🌸 **¡Plan asignado correctamente!**",duration:"**Duración:** {duration}",expires:"**Válido hasta:** {expires}",setupStarted:"❄️ Yukina inició el envío de instrucciones para configurar el Drop Automático.",setupFailed:"🫧 El plan se guardó, pero no se pudo iniciar la configuración del Drop Automático.",dbError:"❄️ No pude guardar el plan en la base de datos.",monthly:"30 días",annual:"365 días"},
"fr-FR":{...base,unauthorized:"🌙 Cette commande est réservée à l'administration de Yukina.",invalid:"❄️ Plan ou durée invalide.",success:"🌸 **Plan attribué avec succès !**",duration:"**Durée :** {duration}",expires:"**Valide jusqu'au :** {expires}",setupStarted:"❄️ Yukina a commencé à envoyer les instructions pour configurer le Drop automatique.",setupFailed:"🫧 Le plan a été enregistré, mais la configuration du Drop automatique n'a pas pu démarrer.",dbError:"❄️ Impossible d'enregistrer le plan dans la base de données.",monthly:"30 jours",annual:"365 jours"},
"ja-JP":{...base,unauthorized:"🌙 このコマンドはYukina管理者専用です。",invalid:"❄️ プランまたは期間が無効です。",success:"🌸 **プランを付与しました！**",user:"**ユーザー:** {user}",plan:"**プラン:** {plan}",duration:"**期間:** {duration}",expires:"**有効期限:** {expires}",setupStarted:"❄️ 自動ドロップ設定の案内を送信し始めました。",setupFailed:"🫧 プランは保存されましたが、自動ドロップの設定を開始できませんでした。",dbError:"❄️ データベースにプランを保存できませんでした。",monthly:"30日",annual:"365日"}
};
for(const l of LANGS) if(!T[l]) T[l]={...base};
function getMessage(language,key,vars={}){const t=T[language]||T["en-US"]; return String(t[key]??base[key]??key).replace(/\{(\w+)\}/g,(_,k)=>vars[k]??"");}
module.exports={LANGS,LOCALES:T,getMessage};