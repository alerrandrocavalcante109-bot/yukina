"use strict";
const LOCALES = {
  "pt-BR": {
    "serverOnly": "❄️ Este comando só funciona dentro de um servidor.",
    "sameUser": "🌸 Escolha duas pessoas diferentes para consultar as estrelas!",
    "prefixUsage": "🌸 Mencione uma pessoa para formar o ship: Yship @membro ou duas: Yship @pessoa1 @pessoa2.",
    "high": "🌸 O destino está fazendo hora extra por vocês!",
    "medium": "💗 Yukina sente uma energia especial neste par...",
    "low": "❄️ Yukina consultou as estrelas. Será que esse laço vai florescer?",
    "error": "💧 As estrelas estão nubladas. Não consegui gerar o cartão agora.",
    "cardTitle": "YUKINA · LAÇOS SOB O LUAR",
    "cardSubtitle": "Combinação do destino",
    "cardFooter": "Diversão entre amigos · Yukina ❄",
    "friendship": "Uma amizade pode florescer por aqui.",
    "story": "Pode nascer uma bela história.",
    "mystery": "O destino ainda guarda mistérios.",
    "starMessage": "As pétalas parecem aproximar vocês.",
    "specialMessage": "Uma conexão digna das estrelas!"
  },
  "en-US": {
    "serverOnly": "❄️ This command only works inside a server.",
    "sameUser": "🌸 Choose two different people to consult the stars!",
    "prefixUsage": "🌸 Mention someone to form the ship: Yship @member or two: Yship @person1 @person2.",
    "high": "🌸 Fate is working overtime for you two!",
    "medium": "💗 Yukina feels a special energy between this pair...",
    "low": "❄️ Yukina consulted the stars. Will this bond bloom?",
    "error": "💧 The stars are cloudy. I couldn't generate the card right now.",
    "cardTitle": "YUKINA · BONDS UNDER THE MOONLIGHT",
    "cardSubtitle": "Destiny match",
    "cardFooter": "Fun among friends · Yukina ❄",
    "friendship": "A friendship could blossom here.",
    "story": "A beautiful story could begin.",
    "mystery": "Destiny still holds mysteries.",
    "starMessage": "The petals seem to draw you closer.",
    "specialMessage": "A connection worthy of the stars!"
  },
  "es-ES": {
    "serverOnly": "❄️ Este comando solo funciona dentro de un servidor.",
    "sameUser": "🌸 ¡Elige a dos personas diferentes para consultar las estrellas!",
    "prefixUsage": "🌸 Menciona a alguien para formar el ship: Yship @miembro o dos: Yship @persona1 @persona2.",
    "high": "🌸 ¡El destino está haciendo horas extra por ustedes!",
    "medium": "💗 Yukina siente una energía especial en esta pareja...",
    "low": "❄️ Yukina consultó las estrellas. ¿Florecerá este vínculo?",
    "error": "💧 Las estrellas están nubladas. No pude generar la tarjeta ahora.",
    "cardTitle": "YUKINA · LAZOS BAJO LA LUNA",
    "cardSubtitle": "Combinación del destino",
    "cardFooter": "Diversión entre amigos · Yukina ❄",
    "friendship": "Una amistad puede florecer aquí.",
    "story": "Puede nacer una bonita historia.",
    "mystery": "El destino aún guarda misterios.",
    "starMessage": "Los pétalos parecen acercarlos.",
    "specialMessage": "¡Una conexión digna de las estrellas!"
  },
  "fr-FR": {
    "serverOnly": "❄️ Cette commande fonctionne uniquement dans un serveur.",
    "sameUser": "🌸 Choisis deux personnes différentes pour consulter les étoiles !",
    "prefixUsage": "🌸 Mentionne une personne pour former le ship : Yship @membre ou deux : Yship @personne1 @personne2.",
    "high": "🌸 Le destin fait des heures supplémentaires pour vous deux !",
    "medium": "💗 Yukina ressent une énergie spéciale entre vous...",
    "low": "❄️ Yukina a consulté les étoiles. Ce lien va-t-il fleurir ?",
    "error": "💧 Les étoiles sont nuageuses. Impossible de générer la carte maintenant.",
    "cardTitle": "YUKINA · LIENS SOUS LA LUNE",
    "cardSubtitle": "Affinité du destin",
    "cardFooter": "Du plaisir entre amis · Yukina ❄",
    "friendship": "Une amitié peut fleurir ici.",
    "story": "Une belle histoire peut commencer.",
    "mystery": "Le destin garde encore ses mystères.",
    "starMessage": "Les pétales semblent vous rapprocher.",
    "specialMessage": "Une connexion digne des étoiles !"
  },
  "ja-JP": {
    "serverOnly": "❄️ このコマンドはサーバー内でのみ使用できます。",
    "sameUser": "🌸 星に尋ねるには、別々の2人を選んでください！",
    "prefixUsage": "🌸 相手をメンションして相性を占います：Yship @メンバー、2人なら Yship @1人目 @2人目。",
    "high": "🌸 運命が2人のために大奮闘しています！",
    "medium": "💗 この2人から特別なエネルギーを感じます…",
    "low": "❄️ Yukinaが星に尋ねました。この絆は花開くでしょうか？",
    "error": "💧 星が曇っています。今はカードを生成できませんでした。",
    "cardTitle": "YUKINA · 月明かりの絆",
    "cardSubtitle": "運命の相性",
    "cardFooter": "友だちと楽しもう · Yukina ❄",
    "friendship": "ここから友情が花開くかもしれません。",
    "story": "素敵な物語が始まるかもしれません。",
    "mystery": "運命にはまだ謎が残っています。",
    "starMessage": "花びらが2人を近づけているようです。",
    "specialMessage": "星にふさわしいつながりです！"
  }
};
const extras=["de-DE","it-IT","ko-KR","zh-CN","zh-TW","ru-RU","ar-SA","hi-IN","bn-IN","nl-NL","pl-PL","tr-TR","uk-UA","vi-VN","th-TH","id-ID","ms-MY","sv-SE","da-DK","fi-FI"];
const base=LOCALES["en-US"];
for (const language of extras) LOCALES[language]=Object.fromEntries(Object.entries(base).map(([key,value])=>[key,value]));
function getMessage(language,key,variables={}){const locale=LOCALES[language]||LOCALES["pt-BR"];const template=locale[key]||LOCALES["pt-BR"][key]||key;return String(template).replace(/\{([a-zA-Z0-9_]+)\}/g,(_,name)=>Object.prototype.hasOwnProperty.call(variables,name)?String(variables[name]):"");}
module.exports={LOCALES,getMessage};
