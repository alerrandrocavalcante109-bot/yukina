"use strict";
const RAW = {
  "pt-BR": [
    "❄️ Este comando só funciona dentro de um servidor.",
    "🌙 Você precisa da permissão **Administrador** para utilizar este comando.",
    "🌸 Foram apagadas **{count}** mensagens com sucesso!",
    "🌸 **Solicitação de banimento**",
    "🌸 **Solicitação de expulsão**",
    "🔒 O canal {channel} foi bloqueado. Para conversar, utilize outro canal disponível.",
    "🔓 O canal {channel} foi desbloqueado conforme as permissões herdadas."
  ],
  "en-US": [
    "❄️ This command only works inside a server.",
    "🌙 You need **Administrator** permission to use this command.",
    "🌸 **{count}** messages were successfully deleted!",
    "🌸 **Ban request**",
    "🌸 **Kick request**",
    "🔒 Channel {channel} has been locked. Please use another available channel to chat.",
    "🔓 Channel {channel} has been unlocked according to inherited permissions."
  ],
  "es-ES": [
    "❄️ Este comando solo funciona dentro de un servidor.",
    "🌙 Necesitas el permiso **Administrador** para usar este comando.",
    "🌸 ¡Se eliminaron **{count}** mensajes correctamente!",
    "🌸 **Solicitud de baneo**",
    "🌸 **Solicitud de expulsión**",
    "🔒 El canal {channel} ha sido bloqueado. Usa otro canal disponible para conversar.",
    "🔓 El canal {channel} ha sido desbloqueado según los permisos heredados."
  ],
  "fr-FR": [
    "❄️ Cette commande fonctionne uniquement dans un serveur.",
    "🌙 Vous devez avoir la permission **Administrateur** pour utiliser cette commande.",
    "🌸 **{count}** messages ont été supprimés avec succès !",
    "🌸 **Demande de bannissement**",
    "🌸 **Demande d’expulsion**",
    "🔒 Le salon {channel} a été verrouillé. Utilisez un autre salon disponible pour discuter.",
    "🔓 Le salon {channel} a été déverrouillé selon les permissions héritées."
  ],
  "ja-JP": [
    "❄️ このコマンドはサーバー内でのみ使用できます。",
    "🌙 このコマンドを使用するには**管理者**権限が必要です。",
    "🌸 **{count}** 件のメッセージを削除しました！",
    "🌸 **BAN申請**",
    "🌸 **キック申請**",
    "🔒 チャンネル {channel} をロックしました。会話には別のチャンネルを使用してください。",
    "🔓 チャンネル {channel} のロックを継承権限に従って解除しました。"
  ],
  "de-DE": [
    "❄️ Dieser Befehl funktioniert nur innerhalb eines Servers.",
    "🌙 Du benötigst die Berechtigung **Administrator**, um diesen Befehl zu verwenden.",
    "🌸 **{count}** Nachrichten wurden erfolgreich gelöscht!",
    "🌸 **Bann-Anfrage**",
    "🌸 **Kick-Anfrage**",
    "🔒 Der Kanal {channel} wurde gesperrt. Bitte nutze einen anderen verfügbaren Kanal.",
    "🔓 Der Kanal {channel} wurde gemäß den geerbten Berechtigungen entsperrt."
  ],
  "it-IT": [
    "❄️ Questo comando funziona solo all'interno di un server.",
    "🌙 Devi avere il permesso **Amministratore** per usare questo comando.",
    "🌸 **{count}** messaggi eliminati con successo!",
    "🌸 **Richiesta di ban**",
    "🌸 **Richiesta di espulsione**",
    "🔒 Il canale {channel} è stato bloccato. Usa un altro canale disponibile per chattare.",
    "🔓 Il canale {channel} è stato sbloccato secondo i permessi ereditati."
  ],
  "ko-KR": [
    "❄️ 이 명령어는 서버 내에서만 사용할 수 있습니다.",
    "🌙 이 명령어를 사용하려면 **관리자** 권한이 필요합니다.",
    "🌸 메시지 **{count}개**를 삭제했습니다!",
    "🌸 **차단 요청**",
    "🌸 **추방 요청**",
    "🔒 채널 {channel}이(가) 잠겼습니다. 다른 채널을 이용해 주세요.",
    "🔓 상속된 권한 설정에 따라 채널 {channel}의 잠금을 해제했습니다."
  ],
  "zh-CN": [
    "❄️ 此命令只能在服务器内使用。",
    "🌙 你需要 **管理员** 权限才能使用此命令。",
    "🌸 已成功删除 **{count}** 条消息！",
    "🌸 **封禁请求**",
    "🌸 **踢出请求**",
    "🔒 频道 {channel} 已锁定。请使用其他可用频道聊天。",
    "🔓 已根据继承的权限解锁频道 {channel}。"
  ],
  "zh-TW": [
    "❄️ 此指令只能在伺服器內使用。",
    "🌙 你需要 **管理員** 權限才能使用此指令。",
    "🌸 已成功刪除 **{count}** 則訊息！",
    "🌸 **封鎖申請**",
    "🌸 **踢出申請**",
    "🔒 頻道 {channel} 已鎖定。請使用其他可用頻道聊天。",
    "🔓 已依照繼承的權限解除頻道 {channel} 的鎖定。"
  ],
  "ru-RU": [
    "❄️ Эта команда работает только на сервере.",
    "🌙 Для использования команды нужны права **Администратора**.",
    "🌸 Успешно удалено сообщений: **{count}**!",
    "🌸 **Запрос на блокировку**",
    "🌸 **Запрос на исключение**",
    "🔒 Канал {channel} заблокирован. Используйте другой доступный канал для общения.",
    "🔓 Блокировка канала {channel} снята в соответствии с унаследованными правами."
  ],
  "ar-SA": [
    "❄️ يعمل هذا الأمر داخل الخادم فقط.",
    "🌙 تحتاج إلى صلاحية **المسؤول** لاستخدام هذا الأمر.",
    "🌸 تم حذف **{count}** رسالة بنجاح!",
    "🌸 **طلب حظر**",
    "🌸 **طلب طرد**",
    "🔒 تم قفل القناة {channel}. يرجى استخدام قناة أخرى متاحة للدردشة.",
    "🔓 تم فتح القناة {channel} وفقًا للأذونات الموروثة."
  ],
  "hi-IN": [
    "❄️ यह कमांड केवल सर्वर के अंदर काम करती है।",
    "🌙 इस कमांड का उपयोग करने के लिए **Administrator** अनुमति आवश्यक है।",
    "🌸 **{count}** संदेश सफलतापूर्वक हटाए गए!",
    "🌸 **बैन अनुरोध**",
    "🌸 **किक अनुरोध**",
    "🔒 चैनल {channel} लॉक कर दिया गया है। बातचीत के लिए कोई दूसरा चैनल इस्तेमाल करें।",
    "🔓 विरासत में मिली अनुमतियों के अनुसार चैनल {channel} अनलॉक कर दिया गया है।"
  ],
  "bn-IN": [
    "❄️ এই কমান্ডটি শুধুমাত্র সার্ভারের ভেতরে কাজ করে।",
    "🌙 এই কমান্ড ব্যবহারের জন্য **Administrator** অনুমতি প্রয়োজন।",
    "🌸 সফলভাবে **{count}**টি বার্তা মুছে ফেলা হয়েছে!",
    "🌸 **ব্যানের অনুরোধ**",
    "🌸 **বহিষ্কারের অনুরোধ**",
    "🔒 {channel} চ্যানেলটি লক করা হয়েছে। কথা বলতে অন্য উপলভ্য চ্যানেল ব্যবহার করুন।",
    "🔓 উত্তরাধিকারসূত্রে পাওয়া অনুমতি অনুযায়ী {channel} চ্যানেলটি আনলক করা হয়েছে।"
  ],
  "nl-NL": [
    "❄️ Dit commando werkt alleen binnen een server.",
    "🌙 Je hebt de machtiging **Beheerder** nodig om dit commando te gebruiken.",
    "🌸 **{count}** berichten zijn succesvol verwijderd!",
    "🌸 **Verzoek om ban**",
    "🌸 **Verzoek om verwijdering**",
    "🔒 Kanaal {channel} is vergrendeld. Gebruik een ander beschikbaar kanaal om te chatten.",
    "🔓 Kanaal {channel} is ontgrendeld volgens de overgenomen machtigingen."
  ],
  "pl-PL": [
    "❄️ Ta komenda działa tylko na serwerze.",
    "🌙 Aby użyć tej komendy, potrzebujesz uprawnienia **Administrator**.",
    "🌸 Pomyślnie usunięto **{count}** wiadomości!",
    "🌸 **Prośba o bana**",
    "🌸 **Prośba o wyrzucenie**",
    "🔒 Kanał {channel} został zablokowany. Użyj innego dostępnego kanału.",
    "🔓 Kanał {channel} został odblokowany zgodnie z odziedziczonymi uprawnieniami."
  ],
  "tr-TR": [
    "❄️ Bu komut yalnızca bir sunucuda çalışır.",
    "🌙 Bu komutu kullanmak için **Yönetici** iznine ihtiyacın var.",
    "🌸 **{count}** mesaj başarıyla silindi!",
    "🌸 **Yasaklama isteği**",
    "🌸 **Sunucudan atma isteği**",
    "🔒 {channel} kanalı kilitlendi. Sohbet etmek için başka bir kanal kullan.",
    "🔓 {channel} kanalının kilidi devralınan izinlere göre açıldı."
  ],
  "uk-UA": [
    "❄️ Ця команда працює лише на сервері.",
    "🌙 Для використання команди потрібен дозвіл **Адміністратора**.",
    "🌸 Успішно видалено **{count}** повідомлень!",
    "🌸 **Запит на блокування**",
    "🌸 **Запит на виключення**",
    "🔒 Канал {channel} заблоковано. Для спілкування скористайтеся іншим каналом.",
    "🔓 Канал {channel} розблоковано відповідно до успадкованих дозволів."
  ],
  "vi-VN": [
    "❄️ Lệnh này chỉ hoạt động trong máy chủ.",
    "🌙 Bạn cần quyền **Quản trị viên** để sử dụng lệnh này.",
    "🌸 Đã xóa thành công **{count}** tin nhắn!",
    "🌸 **Yêu cầu cấm**",
    "🌸 **Yêu cầu đuổi thành viên**",
    "🔒 Kênh {channel} đã bị khóa. Vui lòng dùng kênh khác để trò chuyện.",
    "🔓 Kênh {channel} đã được mở khóa theo quyền kế thừa."
  ],
  "th-TH": [
    "❄️ คำสั่งนี้ใช้งานได้เฉพาะภายในเซิร์ฟเวอร์เท่านั้น",
    "🌙 คุณต้องมีสิทธิ์ **ผู้ดูแลระบบ** เพื่อใช้คำสั่งนี้",
    "🌸 ลบข้อความสำเร็จ **{count}** ข้อความ!",
    "🌸 **คำขอแบน**",
    "🌸 **คำขอเตะสมาชิก**",
    "🔒 ล็อกช่อง {channel} แล้ว โปรดใช้ช่องอื่นที่เปิดให้ใช้งาน",
    "🔓 ปลดล็อกช่อง {channel} ตามสิทธิ์ที่สืบทอดแล้ว"
  ],
  "id-ID": [
    "❄️ Perintah ini hanya berfungsi di dalam server.",
    "🌙 Kamu memerlukan izin **Administrator** untuk menggunakan perintah ini.",
    "🌸 **{count}** pesan berhasil dihapus!",
    "🌸 **Permintaan ban**",
    "🌸 **Permintaan kick**",
    "🔒 Kanal {channel} telah dikunci. Gunakan kanal lain yang tersedia untuk mengobrol.",
    "🔓 Kanal {channel} telah dibuka sesuai izin yang diwariskan."
  ],
  "ms-MY": [
    "❄️ Perintah ini hanya berfungsi dalam pelayan.",
    "🌙 Anda memerlukan kebenaran **Pentadbir** untuk menggunakan perintah ini.",
    "🌸 **{count}** mesej berjaya dipadam!",
    "🌸 **Permintaan sekatan**",
    "🌸 **Permintaan tendang keluar**",
    "🔒 Saluran {channel} telah dikunci. Gunakan saluran lain yang tersedia untuk berbual.",
    "🔓 Saluran {channel} telah dibuka mengikut kebenaran yang diwarisi."
  ],
  "sv-SE": [
    "❄️ Kommandot fungerar endast på en server.",
    "🌙 Du behöver behörigheten **Administratör** för att använda kommandot.",
    "🌸 **{count}** meddelanden har tagits bort!",
    "🌸 **Begäran om avstängning**",
    "🌸 **Begäran om att sparka ut**",
    "🔒 Kanalen {channel} har låsts. Använd en annan tillgänglig kanal för att chatta.",
    "🔓 Kanalen {channel} har låsts upp enligt ärvda behörigheter."
  ],
  "da-DK": [
    "❄️ Kommandoen virker kun på en server.",
    "🌙 Du skal have tilladelsen **Administrator** for at bruge kommandoen.",
    "🌸 **{count}** beskeder blev slettet!",
    "🌸 **Anmodning om ban**",
    "🌸 **Anmodning om udsmidning**",
    "🔒 Kanalen {channel} er låst. Brug en anden tilgængelig kanal til chat.",
    "🔓 Kanalen {channel} er låst op i henhold til nedarvede tilladelser."
  ],
  "fi-FI": [
    "❄️ Tämä komento toimii vain palvelimella.",
    "🌙 Tarvitset **Järjestelmänvalvoja**-oikeuden tämän komennon käyttämiseen.",
    "🌸 **{count}** viestiä poistettiin onnistuneesti!",
    "🌸 **Porttikieltopyyntö**",
    "🌸 **Poistopyyntö**",
    "🔒 Kanava {channel} on lukittu. Käytä keskusteluun toista käytettävissä olevaa kanavaa.",
    "🔓 Kanavan {channel} lukitus avattiin perittyjen oikeuksien mukaisesti."
  ]
};
const KEYS = ["serverOnly","adminPermission","clearSuccess","banTitle","kickTitle","lockSuccess","unlockSuccess"];
const CATALOG = Object.fromEntries(Object.entries(RAW).map(([locale, values]) => [locale, Object.freeze(Object.fromEntries(KEYS.map((key, index) => [key, values[index]])))]));
const EXTRA = {
  "pt-BR": [
    "❄️ Não encontrei esse canal neste servidor.",
    "🌙 Você precisa da permissão **Gerenciar canais** para fazer isso.",
    "🫧 Preciso da permissão **Gerenciar canais** para alterar este canal.",
    "🌙 O canal {channel} já está bloqueado. Não alterei as permissões.",
    "🫧 Não consegui bloquear esse canal. Verifique minhas permissões.",
    "🌙 O canal possui bloqueio herdado de uma categoria ou outra configuração. Não alterei as permissões.",
    "❄️ O canal {channel} não possui bloqueio explícito para remover.",
    "🫧 Não consegui desbloquear esse canal. Verifique minhas permissões."
  ],
  "en-US": [
    "❄️ I couldn't find that channel on this server.",
    "🌙 You need **Manage Channels** permission to do this.",
    "🫧 I need **Manage Channels** permission to change this channel.",
    "🌙 Channel {channel} is already locked. No permissions were changed.",
    "🫧 I couldn't lock this channel. Check my permissions.",
    "🌙 The channel has a lock inherited from a category or another setting. No permissions were changed.",
    "❄️ Channel {channel} has no explicit lock to remove.",
    "🫧 I couldn't unlock this channel. Check my permissions."
  ],
  "es-ES": [
    "❄️ No encontré ese canal en este servidor.",
    "🌙 Necesitas el permiso **Gestionar canales** para hacerlo.",
    "🫧 Necesito el permiso **Gestionar canales** para modificar este canal.",
    "🌙 El canal {channel} ya está bloqueado. No cambié los permisos.",
    "🫧 No pude bloquear este canal. Comprueba mis permisos.",
    "🌙 El canal tiene un bloqueo heredado de una categoría u otra configuración. No cambié los permisos.",
    "❄️ El canal {channel} no tiene un bloqueo explícito que eliminar.",
    "🫧 No pude desbloquear este canal. Comprueba mis permisos."
  ],
  "fr-FR": [
    "❄️ Je n’ai pas trouvé ce salon sur ce serveur.",
    "🌙 Vous devez avoir la permission **Gérer les salons** pour effectuer cette action.",
    "🫧 J’ai besoin de la permission **Gérer les salons** pour modifier ce salon.",
    "🌙 Le salon {channel} est déjà verrouillé. Aucune permission n’a été modifiée.",
    "🫧 Impossible de verrouiller ce salon. Vérifiez mes permissions.",
    "🌙 Le salon est verrouillé par une catégorie ou un autre paramètre hérité. Aucune permission n’a été modifiée.",
    "❄️ Le salon {channel} ne possède aucun verrouillage explicite à supprimer.",
    "🫧 Impossible de déverrouiller ce salon. Vérifiez mes permissions."
  ],
  "ja-JP": [
    "❄️ このサーバーでチャンネルが見つかりません。",
    "🌙 この操作には**チャンネル管理**権限が必要です。",
    "🫧 変更するには**チャンネル管理**権限が必要です。",
    "🌙 チャンネル {channel} はすでにロックされています。権限は変更していません。",
    "🫧 ロックできませんでした。Botの権限を確認してください。",
    "🌙 カテゴリなどからロックが継承されています。権限は変更していません。",
    "❄️ チャンネル {channel} に解除できる明示的なロックはありません。",
    "🫧 ロック解除できませんでした。Botの権限を確認してください。"
  ],
  "de-DE": [
    "❄️ Ich konnte diesen Kanal auf diesem Server nicht finden.",
    "🌙 Du benötigst **Kanäle verwalten**, um dies zu tun.",
    "🫧 Ich benötige **Kanäle verwalten**, um diesen Kanal zu ändern.",
    "🌙 Kanal {channel} ist bereits gesperrt. Es wurden keine Rechte geändert.",
    "🫧 Kanal konnte nicht gesperrt werden. Überprüfe meine Rechte.",
    "🌙 Die Sperre wird von einer Kategorie oder einer anderen Einstellung übernommen. Es wurde nichts geändert.",
    "❄️ Kanal {channel} hat keine explizite Sperre zum Aufheben.",
    "🫧 Kanal konnte nicht entsperrt werden. Überprüfe meine Rechte."
  ],
  "it-IT": [
    "❄️ Non ho trovato questo canale nel server.",
    "🌙 Ti serve il permesso **Gestire i canali** per farlo.",
    "🫧 Mi serve il permesso **Gestire i canali** per modificare questo canale.",
    "🌙 Il canale {channel} è già bloccato. Non ho modificato i permessi.",
    "🫧 Non sono riuscita a bloccare il canale. Controlla i miei permessi.",
    "🌙 Il blocco è ereditato da una categoria o da un'altra impostazione. Non ho modificato i permessi.",
    "❄️ Il canale {channel} non ha un blocco esplicito da rimuovere.",
    "🫧 Non sono riuscita a sbloccare il canale. Controlla i miei permessi."
  ],
  "ko-KR": [
    "❄️ 이 서버에서 채널을 찾을 수 없습니다.",
    "🌙 이 작업에는 **채널 관리** 권한이 필요합니다.",
    "🫧 채널을 변경하려면 **채널 관리** 권한이 필요합니다.",
    "🌙 채널 {channel}은(는) 이미 잠겨 있습니다. 권한을 변경하지 않았습니다.",
    "🫧 채널을 잠글 수 없습니다. 봇 권한을 확인해 주세요.",
    "🌙 카테고리 또는 다른 설정에서 잠금이 상속되었습니다. 권한을 변경하지 않았습니다.",
    "❄️ 채널 {channel}에는 해제할 명시적 잠금이 없습니다.",
    "🫧 채널 잠금을 해제할 수 없습니다. 봇 권한을 확인해 주세요."
  ],
  "zh-CN": [
    "❄️ 在此服务器中找不到该频道。",
    "🌙 你需要 **管理频道** 权限才能执行此操作。",
    "🫧 我需要 **管理频道** 权限才能修改此频道。",
    "🌙 频道 {channel} 已经锁定。我没有更改权限。",
    "🫧 无法锁定此频道，请检查我的权限。",
    "🌙 该频道继承了类别或其他设置的锁定状态。我没有更改权限。",
    "❄️ 频道 {channel} 没有可移除的明确锁定。",
    "🫧 无法解锁此频道，请检查我的权限。"
  ],
  "zh-TW": [
    "❄️ 在此伺服器中找不到該頻道。",
    "🌙 你需要 **管理頻道** 權限才能執行此操作。",
    "🫧 我需要 **管理頻道** 權限才能修改此頻道。",
    "🌙 頻道 {channel} 已經鎖定。我沒有變更權限。",
    "🫧 無法鎖定此頻道，請檢查我的權限。",
    "🌙 頻道繼承了分類或其他設定的鎖定狀態。我沒有變更權限。",
    "❄️ 頻道 {channel} 沒有可移除的明確鎖定。",
    "🫧 無法解除此頻道鎖定，請檢查我的權限。"
  ],
  "ru-RU": [
    "❄️ Не удалось найти этот канал на сервере.",
    "🌙 Требуется разрешение **Управление каналами**.",
    "🫧 Мне нужно разрешение **Управление каналами**, чтобы изменить канал.",
    "🌙 Канал {channel} уже заблокирован. Права не изменены.",
    "🫧 Не удалось заблокировать канал. Проверьте мои права.",
    "🌙 Блокировка унаследована от категории или другой настройки. Права не изменены.",
    "❄️ На канале {channel} нет явной блокировки для снятия.",
    "🫧 Не удалось разблокировать канал. Проверьте мои права."
  ],
  "ar-SA": [
    "❄️ لم أجد هذه القناة في هذا الخادم.",
    "🌙 تحتاج إلى صلاحية **إدارة القنوات** لتنفيذ ذلك.",
    "🫧 أحتاج إلى صلاحية **إدارة القنوات** لتعديل هذه القناة.",
    "🌙 القناة {channel} مقفلة بالفعل. لم أغيّر الأذونات.",
    "🫧 تعذر قفل القناة. تحقق من أذوناتي.",
    "🌙 القفل موروث من فئة أو إعداد آخر. لم أغيّر الأذونات.",
    "❄️ لا يوجد قفل صريح على القناة {channel} لإزالته.",
    "🫧 تعذر فتح القناة. تحقق من أذوناتي."
  ],
  "hi-IN": [
    "❄️ मुझे इस सर्वर में यह चैनल नहीं मिला।",
    "🌙 इसके लिए **Manage Channels** अनुमति आवश्यक है।",
    "🫧 चैनल बदलने के लिए मुझे **Manage Channels** अनुमति चाहिए।",
    "🌙 चैनल {channel} पहले से लॉक है। मैंने अनुमतियाँ नहीं बदलीं।",
    "🫧 चैनल लॉक नहीं कर सकी। मेरी अनुमतियाँ जाँचें।",
    "🌙 चैनल किसी श्रेणी या अन्य सेटिंग से लॉक है। मैंने अनुमतियाँ नहीं बदलीं।",
    "❄️ चैनल {channel} पर हटाने के लिए कोई स्पष्ट लॉक नहीं है।",
    "🫧 चैनल अनलॉक नहीं कर सकी। मेरी अनुमतियाँ जाँचें।"
  ],
  "bn-IN": [
    "❄️ এই সার্ভারে চ্যানেলটি খুঁজে পাইনি।",
    "🌙 এটি করতে **Manage Channels** অনুমতি প্রয়োজন।",
    "🫧 চ্যানেল পরিবর্তন করতে আমার **Manage Channels** অনুমতি প্রয়োজন।",
    "🌙 {channel} চ্যানেলটি ইতিমধ্যেই লক করা। অনুমতি বদলাইনি।",
    "🫧 চ্যানেলটি লক করতে পারিনি। আমার অনুমতি পরীক্ষা করুন।",
    "🌙 বিভাগ বা অন্য সেটিং থেকে লকটি এসেছে। অনুমতি বদলাইনি।",
    "❄️ {channel} চ্যানেলে সরানোর মতো স্পষ্ট লক নেই।",
    "🫧 চ্যানেলটি আনলক করতে পারিনি। আমার অনুমতি পরীক্ষা করুন।"
  ],
  "nl-NL": [
    "❄️ Ik kon dat kanaal niet vinden op deze server.",
    "🌙 Je hebt **Kanalen beheren** nodig om dit te doen.",
    "🫧 Ik heb **Kanalen beheren** nodig om dit kanaal te wijzigen.",
    "🌙 Kanaal {channel} is al vergrendeld. Ik heb geen machtigingen gewijzigd.",
    "🫧 Ik kon dit kanaal niet vergrendelen. Controleer mijn machtigingen.",
    "🌙 De vergrendeling is overgenomen van een categorie of andere instelling. Er is niets gewijzigd.",
    "❄️ Kanaal {channel} heeft geen expliciete vergrendeling om te verwijderen.",
    "🫧 Ik kon dit kanaal niet ontgrendelen. Controleer mijn machtigingen."
  ],
  "pl-PL": [
    "❄️ Nie znaleziono tego kanału na serwerze.",
    "🌙 Potrzebujesz uprawnienia **Zarządzanie kanałami**.",
    "🫧 Potrzebuję uprawnienia **Zarządzanie kanałami**, aby zmienić kanał.",
    "🌙 Kanał {channel} jest już zablokowany. Nie zmieniono uprawnień.",
    "🫧 Nie udało się zablokować kanału. Sprawdź moje uprawnienia.",
    "🌙 Blokada jest odziedziczona z kategorii lub innego ustawienia. Nie zmieniono uprawnień.",
    "❄️ Kanał {channel} nie ma jawnej blokady do usunięcia.",
    "🫧 Nie udało się odblokować kanału. Sprawdź moje uprawnienia."
  ],
  "tr-TR": [
    "❄️ Bu sunucuda bu kanalı bulamadım.",
    "🌙 Bunun için **Kanalları Yönet** izni gerekir.",
    "🫧 Bu kanalı değiştirmek için **Kanalları Yönet** iznine ihtiyacım var.",
    "🌙 {channel} kanalı zaten kilitli. İzinleri değiştirmedim.",
    "🫧 Kanalı kilitleyemedim. İzinlerimi kontrol et.",
    "🌙 Kanal kilidi bir kategoriden veya başka ayardan devralmış. İzinleri değiştirmedim.",
    "❄️ {channel} kanalında kaldırılacak açık bir kilit yok.",
    "🫧 Kanalın kilidini açamadım. İzinlerimi kontrol et."
  ],
  "uk-UA": [
    "❄️ Не вдалося знайти цей канал на сервері.",
    "🌙 Потрібен дозвіл **Керування каналами**.",
    "🫧 Мені потрібен дозвіл **Керування каналами**, щоб змінити канал.",
    "🌙 Канал {channel} уже заблокований. Дозволи не змінено.",
    "🫧 Не вдалося заблокувати канал. Перевірте мої дозволи.",
    "🌙 Блокування успадковане від категорії або іншого налаштування. Дозволи не змінено.",
    "❄️ На каналі {channel} немає явного блокування для скасування.",
    "🫧 Не вдалося розблокувати канал. Перевірте мої дозволи."
  ],
  "vi-VN": [
    "❄️ Tôi không tìm thấy kênh đó trong máy chủ này.",
    "🌙 Bạn cần quyền **Quản lý kênh** để thực hiện việc này.",
    "🫧 Tôi cần quyền **Quản lý kênh** để thay đổi kênh này.",
    "🌙 Kênh {channel} đã bị khóa. Tôi không thay đổi quyền.",
    "🫧 Tôi không thể khóa kênh. Hãy kiểm tra quyền của tôi.",
    "🌙 Kênh kế thừa trạng thái khóa từ danh mục hoặc cài đặt khác. Tôi không thay đổi quyền.",
    "❄️ Kênh {channel} không có khóa cụ thể để gỡ bỏ.",
    "🫧 Tôi không thể mở khóa kênh. Hãy kiểm tra quyền của tôi."
  ],
  "th-TH": [
    "❄️ ไม่พบช่องนี้ในเซิร์ฟเวอร์นี้",
    "🌙 คุณต้องมีสิทธิ์ **จัดการช่อง** เพื่อดำเนินการนี้",
    "🫧 ฉันต้องมีสิทธิ์ **จัดการช่อง** เพื่อแก้ไขช่องนี้",
    "🌙 ช่อง {channel} ถูกล็อกอยู่แล้ว ฉันไม่ได้เปลี่ยนสิทธิ์",
    "🫧 ไม่สามารถล็อกช่องได้ โปรดตรวจสอบสิทธิ์ของฉัน",
    "🌙 ช่องรับสถานะล็อกจากหมวดหมู่หรือการตั้งค่าอื่น ฉันไม่ได้เปลี่ยนสิทธิ์",
    "❄️ ช่อง {channel} ไม่มีการล็อกโดยตรงให้ยกเลิก",
    "🫧 ไม่สามารถปลดล็อกช่องได้ โปรดตรวจสอบสิทธิ์ของฉัน"
  ],
  "id-ID": [
    "❄️ Saya tidak menemukan kanal itu di server ini.",
    "🌙 Kamu memerlukan izin **Kelola Kanal** untuk melakukan ini.",
    "🫧 Saya memerlukan izin **Kelola Kanal** untuk mengubah kanal ini.",
    "🌙 Kanal {channel} sudah terkunci. Saya tidak mengubah izin.",
    "🫧 Saya tidak dapat mengunci kanal. Periksa izin saya.",
    "🌙 Kanal mewarisi kunci dari kategori atau pengaturan lain. Saya tidak mengubah izin.",
    "❄️ Kanal {channel} tidak memiliki kunci eksplisit untuk dilepas.",
    "🫧 Saya tidak dapat membuka kunci kanal. Periksa izin saya."
  ],
  "ms-MY": [
    "❄️ Saya tidak menemui saluran itu dalam pelayan ini.",
    "🌙 Anda memerlukan kebenaran **Urus Saluran** untuk melakukannya.",
    "🫧 Saya memerlukan kebenaran **Urus Saluran** untuk mengubah saluran ini.",
    "🌙 Saluran {channel} sudah dikunci. Saya tidak mengubah kebenaran.",
    "🫧 Saya tidak dapat mengunci saluran. Semak kebenaran saya.",
    "🌙 Kunci diwarisi daripada kategori atau tetapan lain. Saya tidak mengubah kebenaran.",
    "❄️ Saluran {channel} tiada kunci khusus untuk dibuang.",
    "🫧 Saya tidak dapat membuka kunci saluran. Semak kebenaran saya."
  ],
  "sv-SE": [
    "❄️ Jag hittade inte kanalen på den här servern.",
    "🌙 Du behöver behörigheten **Hantera kanaler** för detta.",
    "🫧 Jag behöver **Hantera kanaler** för att ändra kanalen.",
    "🌙 Kanalen {channel} är redan låst. Jag ändrade inga behörigheter.",
    "🫧 Jag kunde inte låsa kanalen. Kontrollera mina behörigheter.",
    "🌙 Låsningen ärvs från en kategori eller annan inställning. Inget ändrades.",
    "❄️ Kanalen {channel} har ingen uttrycklig låsning att ta bort.",
    "🫧 Jag kunde inte låsa upp kanalen. Kontrollera mina behörigheter."
  ],
  "da-DK": [
    "❄️ Jeg kunne ikke finde kanalen på denne server.",
    "🌙 Du skal have tilladelsen **Administrer kanaler** for dette.",
    "🫧 Jeg skal have **Administrer kanaler** for at ændre kanalen.",
    "🌙 Kanalen {channel} er allerede låst. Ingen tilladelser blev ændret.",
    "🫧 Jeg kunne ikke låse kanalen. Kontrollér mine tilladelser.",
    "🌙 Låsningen er arvet fra en kategori eller anden indstilling. Intet blev ændret.",
    "❄️ Kanalen {channel} har ingen eksplicit lås, der kan fjernes.",
    "🫧 Jeg kunne ikke låse kanalen op. Kontrollér mine tilladelser."
  ],
  "fi-FI": [
    "❄️ En löytänyt kanavaa tältä palvelimelta.",
    "🌙 Tarvitset **Kanavien hallinta** -oikeuden tähän.",
    "🫧 Tarvitsen **Kanavien hallinta** -oikeuden kanavan muuttamiseen.",
    "🌙 Kanava {channel} on jo lukittu. En muuttanut oikeuksia.",
    "🫧 En voinut lukita kanavaa. Tarkista käyttöoikeuteni.",
    "🌙 Lukitus periytyy kategoriasta tai muusta asetuksesta. En muuttanut oikeuksia.",
    "❄️ Kanavalla {channel} ei ole poistettavaa erillistä lukitusta.",
    "🫧 En voinut avata kanavan lukitusta. Tarkista käyttöoikeuteni."
  ]
};
const EXTRA_KEYS = ["channelNotFound","moderatorChannelPermission","botChannelPermission","lockAlready","lockFailure","unlockInherited","unlockNotLocked","unlockFailure"];
for (const [locale, values] of Object.entries(EXTRA)) CATALOG[locale] = Object.freeze({ ...CATALOG[locale], ...Object.fromEntries(EXTRA_KEYS.map((key, index) => [key, values[index]])) });

const INTERACTION_KEYS = ["modConfirmUsed","modConfirmOwner","modConfirmExpired","modActionUnavailable","modHierarchyBlocked","modProcessing","modActionFailed","modNoReason"];
const INTERACTIONS = {
  "pt-BR": [
    "Esta confirmação expirou ou já foi usada. Execute o comando novamente.",
    "Somente quem iniciou esta solicitação pode confirmar.",
    "Esta confirmação expirou. Execute o comando novamente.",
    "Ação bloqueada: servidor, moderador ou permissões não estão mais disponíveis.",
    "Ação bloqueada pela hierarquia de cargos do Discord.",
    "⏳ Confirmação recebida. A Yukina está executando a ação...",
    "❌ Não foi possível concluir a ação. Confira as permissões e a hierarquia de cargos da Yukina.",
    "Nenhum motivo informado."
  ],
  "en-US": [
    "This confirmation expired or has already been used. Run the command again.",
    "Only the person who started this request can confirm it.",
    "This confirmation expired. Run the command again.",
    "Action blocked: the server, moderator, or required permissions are no longer available.",
    "Action blocked by the Discord role hierarchy.",
    "⏳ Confirmation received. Yukina is carrying out the action...",
    "❌ The action could not be completed. Check Yukina's permissions and role hierarchy.",
    "No reason provided."
  ],
  "es-ES": [
    "Esta confirmación ha caducado o ya se utilizó. Ejecuta el comando de nuevo.",
    "Solo quien inició esta solicitud puede confirmarla.",
    "Esta confirmación ha caducado. Ejecuta el comando de nuevo.",
    "Acción bloqueada: el servidor, el moderador o los permisos ya no están disponibles.",
    "Acción bloqueada por la jerarquía de roles de Discord.",
    "⏳ Confirmación recibida. Yukina está realizando la acción...",
    "❌ No se pudo completar la acción. Comprueba los permisos y la jerarquía de Yukina.",
    "No se indicó ningún motivo."
  ],
  "fr-FR": [
    "Cette confirmation a expiré ou a déjà été utilisée. Relancez la commande.",
    "Seule la personne à l’origine de cette demande peut la confirmer.",
    "Cette confirmation a expiré. Relancez la commande.",
    "Action bloquée : serveur, modérateur ou permissions indisponibles.",
    "Action bloquée par la hiérarchie des rôles Discord.",
    "⏳ Confirmation reçue. Yukina effectue l’action...",
    "❌ Impossible de terminer l’action. Vérifiez les permissions et la hiérarchie de Yukina.",
    "Aucun motif indiqué."
  ],
  "ja-JP": [
    "この確認は期限切れか、すでに使用されています。コマンドを再実行してください。",
    "このリクエストを開始したユーザーのみ確認できます。",
    "確認の有効期限が切れました。コマンドを再実行してください。",
    "サーバー、モデレーター、または権限を利用できないため、操作を中止しました。",
    "Discordのロール階層により操作がブロックされました。",
    "⏳ 確認を受け付けました。Yukinaが処理しています...",
    "❌ 操作を完了できません。Yukinaの権限とロール階層を確認してください。",
    "理由は指定されていません。"
  ],
  "de-DE": [
    "Diese Bestätigung ist abgelaufen oder wurde bereits verwendet. Führe den Befehl erneut aus.",
    "Nur die Person, die diese Anfrage gestartet hat, kann sie bestätigen.",
    "Diese Bestätigung ist abgelaufen. Führe den Befehl erneut aus.",
    "Aktion blockiert: Server, Moderator oder erforderliche Berechtigungen sind nicht mehr verfügbar.",
    "Aktion durch die Discord-Rollenhierarchie blockiert.",
    "⏳ Bestätigung erhalten. Yukina führt die Aktion aus...",
    "❌ Die Aktion konnte nicht abgeschlossen werden. Prüfe Yukinas Berechtigungen und Rollenrangfolge.",
    "Kein Grund angegeben."
  ],
  "it-IT": [
    "Questa conferma è scaduta o è già stata utilizzata. Esegui di nuovo il comando.",
    "Solo chi ha avviato la richiesta può confermarla.",
    "Questa conferma è scaduta. Esegui di nuovo il comando.",
    "Azione bloccata: server, moderatore o autorizzazioni non sono più disponibili.",
    "Azione bloccata dalla gerarchia dei ruoli di Discord.",
    "⏳ Conferma ricevuta. Yukina sta eseguendo l'azione...",
    "❌ Impossibile completare l'azione. Controlla i permessi e la gerarchia dei ruoli di Yukina.",
    "Nessun motivo indicato."
  ],
  "ko-KR": [
    "이 확인은 만료되었거나 이미 사용되었습니다. 명령어를 다시 실행하세요.",
    "요청을 시작한 사용자만 확인할 수 있습니다.",
    "확인이 만료되었습니다. 명령어를 다시 실행하세요.",
    "서버, 운영자 또는 필요한 권한을 사용할 수 없어 작업이 차단되었습니다.",
    "Discord 역할 계층으로 인해 작업이 차단되었습니다.",
    "⏳ 확인되었습니다. Yukina가 작업을 수행하고 있습니다...",
    "❌ 작업을 완료할 수 없습니다. Yukina의 권한과 역할 계층을 확인하세요.",
    "사유가 제공되지 않았습니다."
  ],
  "zh-CN": [
    "此确认已过期或已被使用。请重新运行命令。",
    "只有发起此请求的人可以确认。",
    "此确认已过期。请重新运行命令。",
    "操作已阻止：服务器、管理员或所需权限已不可用。",
    "Discord 角色层级阻止了此操作。",
    "⏳ 已收到确认。Yukina 正在执行操作……",
    "❌ 无法完成操作。请检查 Yukina 的权限和角色层级。",
    "未提供原因。"
  ],
  "zh-TW": [
    "此確認已過期或已使用。請重新執行指令。",
    "只有發起此請求的人可以確認。",
    "此確認已過期。請重新執行指令。",
    "操作已封鎖：伺服器、管理員或必要權限已無法使用。",
    "Discord 身分組階級阻止了此操作。",
    "⏳ 已收到確認。Yukina 正在執行操作……",
    "❌ 無法完成操作。請檢查 Yukina 的權限與身分組階級。",
    "未提供原因。"
  ],
  "ru-RU": [
    "Подтверждение истекло или уже использовано. Выполните команду снова.",
    "Подтвердить запрос может только тот, кто его создал.",
    "Срок подтверждения истёк. Выполните команду снова.",
    "Действие заблокировано: сервер, модератор или необходимые права недоступны.",
    "Действие заблокировано иерархией ролей Discord.",
    "⏳ Подтверждение получено. Yukina выполняет действие...",
    "❌ Не удалось выполнить действие. Проверьте права и иерархию ролей Yukina.",
    "Причина не указана."
  ],
  "ar-SA": [
    "انتهت صلاحية هذا التأكيد أو تم استخدامه بالفعل. أعد تنفيذ الأمر.",
    "يمكن فقط لمن بدأ هذا الطلب تأكيده.",
    "انتهت صلاحية التأكيد. أعد تنفيذ الأمر.",
    "تم حظر الإجراء: الخادم أو المشرف أو الأذونات المطلوبة لم تعد متاحة.",
    "تم حظر الإجراء بسبب تسلسل الرتب في Discord.",
    "⏳ تم استلام التأكيد. تنفذ Yukina الإجراء الآن...",
    "❌ تعذر إكمال الإجراء. تحقق من أذونات Yukina وتسلسل الرتب.",
    "لم يتم تقديم سبب."
  ],
  "hi-IN": [
    "यह पुष्टि समाप्त हो गई है या पहले ही उपयोग की जा चुकी है। कमांड फिर चलाएँ।",
    "केवल अनुरोध शुरू करने वाला व्यक्ति इसकी पुष्टि कर सकता है।",
    "यह पुष्टि समाप्त हो गई है। कमांड फिर चलाएँ।",
    "कार्रवाई रोकी गई: सर्वर, मॉडरेटर या आवश्यक अनुमतियाँ उपलब्ध नहीं हैं।",
    "Discord की भूमिका पदानुक्रम ने कार्रवाई रोक दी।",
    "⏳ पुष्टि मिल गई। Yukina कार्रवाई कर रही है...",
    "❌ कार्रवाई पूरी नहीं हो सकी। Yukina की अनुमतियाँ और भूमिका क्रम जाँचें।",
    "कोई कारण नहीं दिया गया।"
  ],
  "bn-IN": [
    "এই নিশ্চিতকরণের মেয়াদ শেষ হয়েছে বা এটি ইতিমধ্যে ব্যবহৃত হয়েছে। কমান্ডটি আবার চালান।",
    "শুধু যিনি অনুরোধটি শুরু করেছেন তিনিই নিশ্চিত করতে পারবেন।",
    "নিশ্চিতকরণের মেয়াদ শেষ হয়েছে। কমান্ডটি আবার চালান।",
    "কাজটি আটকে দেওয়া হয়েছে: সার্ভার, মডারেটর বা প্রয়োজনীয় অনুমতি আর উপলভ্য নেই।",
    "Discord-এর রোলের স্তরবিন্যাসের কারণে কাজটি আটকে গেছে।",
    "⏳ নিশ্চিতকরণ পাওয়া গেছে। Yukina কাজটি সম্পন্ন করছে...",
    "❌ কাজটি সম্পন্ন করা যায়নি। Yukina-এর অনুমতি ও রোলের স্তর পরীক্ষা করুন।",
    "কোনো কারণ দেওয়া হয়নি।"
  ],
  "nl-NL": [
    "Deze bevestiging is verlopen of al gebruikt. Voer de opdracht opnieuw uit.",
    "Alleen degene die dit verzoek startte kan het bevestigen.",
    "Deze bevestiging is verlopen. Voer de opdracht opnieuw uit.",
    "Actie geblokkeerd: server, moderator of vereiste machtigingen zijn niet meer beschikbaar.",
    "Actie geblokkeerd door de Discord-rollenhiërarchie.",
    "⏳ Bevestiging ontvangen. Yukina voert de actie uit...",
    "❌ De actie kon niet worden voltooid. Controleer Yukina's machtigingen en rollenhiërarchie.",
    "Geen reden opgegeven."
  ],
  "pl-PL": [
    "To potwierdzenie wygasło lub zostało już użyte. Uruchom polecenie ponownie.",
    "Tylko osoba, która rozpoczęła to żądanie, może je potwierdzić.",
    "Potwierdzenie wygasło. Uruchom polecenie ponownie.",
    "Działanie zablokowane: serwer, moderator lub wymagane uprawnienia są niedostępne.",
    "Działanie zablokowane przez hierarchię ról Discorda.",
    "⏳ Potwierdzenie otrzymane. Yukina wykonuje działanie...",
    "❌ Nie udało się wykonać działania. Sprawdź uprawnienia i hierarchię ról Yukiny.",
    "Nie podano powodu."
  ],
  "tr-TR": [
    "Bu onayın süresi doldu veya zaten kullanıldı. Komutu yeniden çalıştır.",
    "Bu isteği yalnızca başlatan kişi onaylayabilir.",
    "Bu onayın süresi doldu. Komutu yeniden çalıştır.",
    "İşlem engellendi: sunucu, moderatör veya gerekli izinler artık kullanılamıyor.",
    "İşlem Discord rol hiyerarşisi tarafından engellendi.",
    "⏳ Onay alındı. Yukina işlemi gerçekleştiriyor...",
    "❌ İşlem tamamlanamadı. Yukina'nın izinlerini ve rol hiyerarşisini kontrol et.",
    "Sebep belirtilmedi."
  ],
  "uk-UA": [
    "Термін дії підтвердження минув або його вже використано. Запустіть команду знову.",
    "Підтвердити запит може лише той, хто його створив.",
    "Термін дії підтвердження минув. Запустіть команду знову.",
    "Дію заблоковано: сервер, модератор або потрібні дозволи більше недоступні.",
    "Дію заблоковано ієрархією ролей Discord.",
    "⏳ Підтвердження отримано. Yukina виконує дію...",
    "❌ Не вдалося завершити дію. Перевірте дозволи та ієрархію ролей Yukina.",
    "Причину не вказано."
  ],
  "vi-VN": [
    "Xác nhận này đã hết hạn hoặc đã được sử dụng. Hãy chạy lại lệnh.",
    "Chỉ người tạo yêu cầu mới có thể xác nhận.",
    "Xác nhận này đã hết hạn. Hãy chạy lại lệnh.",
    "Hành động bị chặn: máy chủ, người kiểm duyệt hoặc quyền cần thiết không còn khả dụng.",
    "Hành động bị chặn bởi thứ bậc vai trò Discord.",
    "⏳ Đã nhận xác nhận. Yukina đang thực hiện...",
    "❌ Không thể hoàn tất hành động. Hãy kiểm tra quyền và thứ bậc vai trò của Yukina.",
    "Không có lý do được cung cấp."
  ],
  "th-TH": [
    "การยืนยันนี้หมดอายุหรือถูกใช้ไปแล้ว โปรดเรียกใช้คำสั่งอีกครั้ง",
    "เฉพาะผู้เริ่มคำขอนี้เท่านั้นที่ยืนยันได้",
    "การยืนยันนี้หมดอายุแล้ว โปรดเรียกใช้คำสั่งอีกครั้ง",
    "ระงับการดำเนินการ: เซิร์ฟเวอร์ ผู้ดูแล หรือสิทธิ์ที่จำเป็นไม่พร้อมใช้งาน",
    "ลำดับบทบาทของ Discord ขัดขวางการดำเนินการ",
    "⏳ ได้รับการยืนยันแล้ว Yukina กำลังดำเนินการ...",
    "❌ ดำเนินการไม่สำเร็จ โปรดตรวจสอบสิทธิ์และลำดับบทบาทของ Yukina",
    "ไม่ได้ระบุเหตุผล"
  ],
  "id-ID": [
    "Konfirmasi ini kedaluwarsa atau sudah digunakan. Jalankan perintah lagi.",
    "Hanya orang yang memulai permintaan ini yang dapat mengonfirmasi.",
    "Konfirmasi ini kedaluwarsa. Jalankan perintah lagi.",
    "Tindakan diblokir: server, moderator, atau izin yang diperlukan tidak lagi tersedia.",
    "Tindakan diblokir oleh hierarki peran Discord.",
    "⏳ Konfirmasi diterima. Yukina sedang menjalankan tindakan...",
    "❌ Tindakan tidak dapat diselesaikan. Periksa izin dan hierarki peran Yukina.",
    "Tidak ada alasan yang diberikan."
  ],
  "ms-MY": [
    "Pengesahan ini telah tamat tempoh atau sudah digunakan. Jalankan perintah sekali lagi.",
    "Hanya orang yang memulakan permintaan ini boleh mengesahkannya.",
    "Pengesahan ini telah tamat tempoh. Jalankan perintah sekali lagi.",
    "Tindakan disekat: pelayan, moderator atau kebenaran yang diperlukan tidak lagi tersedia.",
    "Tindakan disekat oleh hierarki peranan Discord.",
    "⏳ Pengesahan diterima. Yukina sedang melaksanakan tindakan...",
    "❌ Tindakan tidak dapat diselesaikan. Semak kebenaran dan hierarki peranan Yukina.",
    "Tiada sebab diberikan."
  ],
  "sv-SE": [
    "Den här bekräftelsen har löpt ut eller redan använts. Kör kommandot igen.",
    "Endast personen som startade begäran kan bekräfta den.",
    "Bekräftelsen har löpt ut. Kör kommandot igen.",
    "Åtgärden blockerades: servern, moderatorn eller nödvändiga behörigheter är inte längre tillgängliga.",
    "Åtgärden blockerades av Discords rollhierarki.",
    "⏳ Bekräftelse mottagen. Yukina utför åtgärden...",
    "❌ Åtgärden kunde inte slutföras. Kontrollera Yukinas behörigheter och rollhierarki.",
    "Ingen anledning angavs."
  ],
  "da-DK": [
    "Denne bekræftelse er udløbet eller allerede brugt. Kør kommandoen igen.",
    "Kun personen, der startede anmodningen, kan bekræfte den.",
    "Bekræftelsen er udløbet. Kør kommandoen igen.",
    "Handlingen blev blokeret: serveren, moderatoren eller nødvendige tilladelser er ikke længere tilgængelige.",
    "Handlingen blev blokeret af Discords rollehierarki.",
    "⏳ Bekræftelse modtaget. Yukina udfører handlingen...",
    "❌ Handlingen kunne ikke fuldføres. Kontrollér Yukinas tilladelser og rollehierarki.",
    "Ingen årsag angivet."
  ],
  "fi-FI": [
    "Tämä vahvistus on vanhentunut tai jo käytetty. Suorita komento uudelleen.",
    "Vain pyynnön aloittanut henkilö voi vahvistaa sen.",
    "Vahvistus on vanhentunut. Suorita komento uudelleen.",
    "Toiminto estettiin: palvelin, valvoja tai tarvittavat oikeudet eivät ole enää käytettävissä.",
    "Discordin roolihierarkia esti toiminnon.",
    "⏳ Vahvistus vastaanotettu. Yukina suorittaa toimintoa...",
    "❌ Toimintoa ei voitu suorittaa. Tarkista Yukinan oikeudet ja roolihierarkia.",
    "Syytä ei annettu."
  ]
};
for (const [locale, values] of Object.entries(INTERACTIONS)) CATALOG[locale] = Object.freeze({...CATALOG[locale], ...Object.fromEntries(INTERACTION_KEYS.map((key,index)=>[key,values[index]]))});


// Mensagens finais dos fluxos de banimento e expulsão.
const RESULT_KEYS = ["banSilentResult","banPublicResult","kickSilentResult","kickPublicResult"];
const RESULTS = {
"pt-BR":["❄️ O banimento foi aplicado discretamente, sem anúncio público.","🌸 O banimento foi aplicado. Que a tranquilidade e o respeito prevaleçam na comunidade.","❄️ A expulsão foi realizada discretamente, sem anúncio público.","🌸 O membro foi expulso do servidor. Que a tranquilidade e o respeito prevaleçam na comunidade."],
"en-US":["❄️ The ban was applied discreetly, without a public announcement.","🌸 The ban was applied. May peace and respect prevail in the community.","❄️ The kick was carried out discreetly, without a public announcement.","🌸 The member was removed from the server. May peace and respect prevail in the community."],
"es-ES":["❄️ El bloqueo se aplicó discretamente, sin anuncio público.","🌸 El bloqueo se aplicó. Que prevalezcan la tranquilidad y el respeto en la comunidad.","❄️ La expulsión se realizó discretamente, sin anuncio público.","🌸 El miembro fue expulsado del servidor. Que prevalezcan la tranquilidad y el respeto."],
"fr-FR":["❄️ Le bannissement a été appliqué discrètement, sans annonce publique.","🌸 Le bannissement a été appliqué. Que le calme et le respect règnent dans la communauté.","❄️ L’expulsion a été effectuée discrètement, sans annonce publique.","🌸 Le membre a été expulsé du serveur. Que le calme et le respect règnent."],
"ja-JP":["❄️ 公開告知なしで、非公開のままBANを実行しました。","🌸 BANを実行しました。コミュニティに平穏と敬意が保たれますように。","❄️ 公開告知なしで、非公開のままメンバーを追放しました。","🌸 メンバーをサーバーから追放しました。平穏と敬意が保たれますように。"],
"de-DE":["❄️ Der Bann wurde diskret und ohne öffentliche Ankündigung durchgeführt.","🌸 Der Bann wurde durchgeführt. Mögen Ruhe und Respekt in der Community bestehen bleiben.","❄️ Der Kick wurde diskret und ohne öffentliche Ankündigung durchgeführt.","🌸 Das Mitglied wurde vom Server entfernt. Mögen Ruhe und Respekt bestehen bleiben."],
"it-IT":["❄️ Il ban è stato applicato in modo discreto, senza annuncio pubblico.","🌸 Il ban è stato applicato. Che tranquillità e rispetto prevalgano nella comunità.","❄️ L'espulsione è avvenuta in modo discreto, senza annuncio pubblico.","🌸 Il membro è stato espulso dal server. Che prevalgano tranquillità e rispetto."],
"ko-KR":["❄️ 공개 안내 없이 조용히 차단을 적용했습니다.","🌸 차단이 적용되었습니다. 커뮤니티에 평온과 존중이 함께하길 바랍니다.","❄️ 공개 안내 없이 조용히 추방했습니다.","🌸 멤버가 서버에서 추방되었습니다. 평온과 존중이 함께하길 바랍니다."],
"zh-CN":["❄️ 已静默封禁该用户，未发布公开公告。","🌸 封禁已执行。愿社区保持平和与尊重。","❄️ 已静默踢出该成员，未发布公开公告。","🌸 该成员已被移出服务器。愿社区保持平和与尊重。"],
"zh-TW":["❄️ 已靜默封鎖該使用者，未發布公開公告。","🌸 封鎖已執行。願社群保持平和與尊重。","❄️ 已靜默踢出該成員，未發布公開公告。","🌸 該成員已被移出伺服器。願社群保持平和與尊重。"],
"ru-RU":["❄️ Блокировка выполнена скрытно, без публичного объявления.","🌸 Блокировка применена. Пусть в сообществе царят спокойствие и уважение.","❄️ Исключение выполнено скрытно, без публичного объявления.","🌸 Участник исключён с сервера. Пусть сохраняются спокойствие и уважение."],
"ar-SA":["❄️ تم تنفيذ الحظر بسرية دون إعلان عام.","🌸 تم تنفيذ الحظر. نتمنى أن يسود الهدوء والاحترام في المجتمع.","❄️ تم الطرد بسرية دون إعلان عام.","🌸 تمت إزالة العضو من الخادم. نتمنى استمرار الهدوء والاحترام."],
"hi-IN":["❄️ बिना सार्वजनिक घोषणा के प्रतिबंध चुपचाप लागू किया गया।","🌸 प्रतिबंध लागू कर दिया गया। समुदाय में शांति और सम्मान बना रहे।","❄️ बिना सार्वजनिक घोषणा के सदस्य को चुपचाप हटाया गया।","🌸 सदस्य को सर्वर से हटा दिया गया। समुदाय में शांति और सम्मान बना रहे।"],
"bn-IN":["❄️ কোনো প্রকাশ্য ঘোষণা ছাড়াই নীরবে নিষেধাজ্ঞা কার্যকর হয়েছে।","🌸 নিষেধাজ্ঞা কার্যকর হয়েছে। সম্প্রদায়ে শান্তি ও সম্মান বজায় থাকুক।","❄️ কোনো প্রকাশ্য ঘোষণা ছাড়াই সদস্যকে নীরবে বহিষ্কার করা হয়েছে।","🌸 সদস্যকে সার্ভার থেকে বহিষ্কার করা হয়েছে। শান্তি ও সম্মান বজায় থাকুক।"],
"nl-NL":["❄️ De ban is discreet uitgevoerd, zonder openbare aankondiging.","🌸 De ban is uitgevoerd. Mogen rust en respect in de community blijven bestaan.","❄️ De verwijdering is discreet uitgevoerd, zonder openbare aankondiging.","🌸 Het lid is van de server verwijderd. Mogen rust en respect blijven bestaan."],
"pl-PL":["❄️ Ban został nałożony dyskretnie, bez publicznego ogłoszenia.","🌸 Ban został nałożony. Niech w społeczności panują spokój i szacunek.","❄️ Wyrzucenie odbyło się dyskretnie, bez publicznego ogłoszenia.","🌸 Członek został usunięty z serwera. Niech panują spokój i szacunek."],
"tr-TR":["❄️ Yasaklama, herkese açık duyuru yapılmadan sessizce uygulandı.","🌸 Yasaklama uygulandı. Toplulukta huzur ve saygı hâkim olsun.","❄️ Üyeyi atma işlemi herkese açık duyuru olmadan yapıldı.","🌸 Üye sunucudan çıkarıldı. Toplulukta huzur ve saygı hâkim olsun."],
"uk-UA":["❄️ Блокування виконано непублічно, без оголошення.","🌸 Блокування застосовано. Нехай у спільноті панують спокій і повага.","❄️ Виключення виконано непублічно, без оголошення.","🌸 Учасника виключено із сервера. Нехай панують спокій і повага."],
"vi-VN":["❄️ Lệnh cấm đã được thực hiện kín đáo, không có thông báo công khai.","🌸 Lệnh cấm đã được áp dụng. Mong cộng đồng luôn bình yên và tôn trọng nhau.","❄️ Việc đuổi thành viên được thực hiện kín đáo, không có thông báo công khai.","🌸 Thành viên đã bị đuổi khỏi máy chủ. Mong cộng đồng luôn bình yên và tôn trọng nhau."],
"th-TH":["❄️ ดำเนินการแบนอย่างเงียบ ๆ โดยไม่มีประกาศสาธารณะ","🌸 ดำเนินการแบนแล้ว ขอให้ชุมชนคงไว้ซึ่งความสงบและความเคารพ","❄️ นำสมาชิกออกอย่างเงียบ ๆ โดยไม่มีประกาศสาธารณะ","🌸 นำสมาชิกออกจากเซิร์ฟเวอร์แล้ว ขอให้ชุมชนสงบและเคารพกัน"],
"id-ID":["❄️ Pemblokiran dilakukan secara diam-diam tanpa pengumuman publik.","🌸 Pemblokiran telah diterapkan. Semoga ketenangan dan rasa hormat terjaga di komunitas.","❄️ Pengusiran dilakukan secara diam-diam tanpa pengumuman publik.","🌸 Anggota telah dikeluarkan dari server. Semoga ketenangan dan rasa hormat terjaga."],
"ms-MY":["❄️ Sekatan dilaksanakan secara senyap tanpa pengumuman awam.","🌸 Sekatan telah dilaksanakan. Semoga keamanan dan rasa hormat kekal dalam komuniti.","❄️ Penyingkiran dilaksanakan secara senyap tanpa pengumuman awam.","🌸 Ahli telah disingkirkan daripada pelayan. Semoga keamanan dan rasa hormat kekal."],
"sv-SE":["❄️ Bannlysningen genomfördes diskret utan offentligt meddelande.","🌸 Bannlysningen är genomförd. Må lugn och respekt råda i gemenskapen.","❄️ Uteslutningen genomfördes diskret utan offentligt meddelande.","🌸 Medlemmen har tagits bort från servern. Må lugn och respekt råda."],
"da-DK":["❄️ Udelukkelsen blev udført diskret uden offentlig meddelelse.","🌸 Udelukkelsen er gennemført. Må ro og respekt præge fællesskabet.","❄️ Fjernelsen blev udført diskret uden offentlig meddelelse.","🌸 Medlemmet er fjernet fra serveren. Må ro og respekt præge fællesskabet."],
"fi-FI":["❄️ Porttikielto toteutettiin huomaamattomasti ilman julkista ilmoitusta.","🌸 Porttikielto on asetettu. Olkoon yhteisössä rauha ja kunnioitus.","❄️ Poistaminen tehtiin huomaamattomasti ilman julkista ilmoitusta.","🌸 Jäsen poistettiin palvelimelta. Olkoon yhteisössä rauha ja kunnioitus."]
};
for (const [locale, values] of Object.entries(RESULTS)) CATALOG[locale] = Object.freeze({...CATALOG[locale], ...Object.fromEntries(RESULT_KEYS.map((key,index)=>[key,values[index]]))});


const CLEAR_KEYS = ["clearAmountInvalid","clearBotPermission","clearTooFew","clearTooFewDeleted","clearExpired","clearFailed"];
const CLEAR_MESSAGES = {
  "pt-BR": [
    "❄️ Informe uma quantidade entre **2 e 100 mensagens**.",
    "🫧 Preciso da permissão **Gerenciar mensagens** neste canal.",
    "🫧 Encontrei menos de 2 mensagens anteriores, recentes e que podem ser apagadas. Mensagens com mais de 14 dias são preservadas.",
    "🫧 Encontrei menos de 2 mensagens anteriores recentes que podem ser apagadas. Mensagens com mais de 14 dias são preservadas.",
    "❄️ Algumas mensagens selecionadas ultrapassaram o limite de **14 dias** e não podem ser excluídas pelo Discord.\n\n🌸 Por segurança, elas foram preservadas. Apenas mensagens dentro do prazo permitido foram removidas.",
    "🫧 Não consegui limpar o chat. Verifique minhas permissões e tente novamente."
  ],
  "en-US": [
    "❄️ Enter an amount between **2 and 100 messages**.",
    "🫧 I need the **Manage Messages** permission in this channel.",
    "🫧 I found fewer than 2 recent previous messages that can be deleted. Messages older than 14 days are preserved.",
    "🫧 Fewer than 2 recent previous messages can be deleted. Messages older than 14 days are preserved.",
    "❄️ Some selected messages are older than **14 days** and can no longer be deleted by Discord.\n\n🌸 They were preserved for safety. Only messages within the allowed period were removed.",
    "🫧 I couldn't clear the chat. Check my permissions and try again."
  ],
  "es-ES": [
    "❄️ Indica una cantidad entre **2 y 100 mensajes**.",
    "🫧 Necesito el permiso **Gestionar mensajes** en este canal.",
    "🫧 Encontré menos de 2 mensajes anteriores recientes que se puedan borrar. Se conservan los mensajes de más de 14 días.",
    "🫧 Hay menos de 2 mensajes recientes que se puedan borrar. Se conservan los mensajes de más de 14 días.",
    "❄️ Algunos mensajes seleccionados superan los **14 días** y Discord ya no permite eliminarlos.\n\n🌸 Se conservaron por seguridad. Solo se borraron los mensajes dentro del plazo permitido.",
    "🫧 No pude limpiar el chat. Comprueba mis permisos e inténtalo de nuevo."
  ],
  "fr-FR": [
    "❄️ Indiquez un nombre entre **2 et 100 messages**.",
    "🫧 J’ai besoin de la permission **Gérer les messages** dans ce salon.",
    "🫧 J’ai trouvé moins de 2 messages récents pouvant être supprimés. Les messages de plus de 14 jours sont conservés.",
    "🫧 Moins de 2 messages récents peuvent être supprimés. Les messages de plus de 14 jours sont conservés.",
    "❄️ Certains messages sélectionnés datent de plus de **14 jours** et ne peuvent plus être supprimés par Discord.\n\n🌸 Ils ont été conservés par sécurité. Seuls les messages dans le délai autorisé ont été supprimés.",
    "🫧 Impossible de nettoyer le salon. Vérifiez mes permissions et réessayez."
  ],
  "ja-JP": [
    "❄️ **2～100件**のメッセージ数を指定してください。",
    "🫧 このチャンネルで**メッセージの管理**権限が必要です。",
    "🫧 削除可能な最近のメッセージが2件未満です。14日を超えたメッセージは保持されます。",
    "🫧 削除可能な最近のメッセージが2件未満です。14日を超えたメッセージは保持されます。",
    "❄️ 選択したメッセージの一部は**14日以上**経過しており、Discordでは削除できません。\n\n🌸 安全のため保持しました。許可期間内のメッセージのみ削除しました。",
    "🫧 チャットを削除できませんでした。権限を確認して再試行してください。"
  ],
  "de-DE": [
    "❄️ Gib eine Anzahl zwischen **2 und 100 Nachrichten** an.",
    "🫧 Ich benötige in diesem Kanal die Berechtigung **Nachrichten verwalten**.",
    "🫧 Ich habe weniger als 2 aktuelle, löschbare Nachrichten gefunden. Nachrichten älter als 14 Tage bleiben erhalten.",
    "🫧 Weniger als 2 aktuelle Nachrichten können gelöscht werden. Nachrichten älter als 14 Tage bleiben erhalten.",
    "❄️ Einige ausgewählte Nachrichten sind älter als **14 Tage** und können von Discord nicht mehr gelöscht werden.\n\n🌸 Sie wurden aus Sicherheitsgründen beibehalten. Nur Nachrichten innerhalb der Frist wurden entfernt.",
    "🫧 Der Chat konnte nicht geleert werden. Prüfe meine Berechtigungen und versuche es erneut."
  ],
  "it-IT": [
    "❄️ Indica una quantità tra **2 e 100 messaggi**.",
    "🫧 In questo canale mi serve il permesso **Gestire i messaggi**.",
    "🫧 Ho trovato meno di 2 messaggi recenti eliminabili. I messaggi più vecchi di 14 giorni vengono conservati.",
    "🫧 Meno di 2 messaggi recenti possono essere eliminati. Quelli più vecchi di 14 giorni vengono conservati.",
    "❄️ Alcuni messaggi selezionati hanno più di **14 giorni** e Discord non consente più di eliminarli.\n\n🌸 Sono stati conservati per sicurezza. Sono stati rimossi solo i messaggi entro il limite consentito.",
    "🫧 Non sono riuscita a pulire la chat. Controlla i miei permessi e riprova."
  ],
  "ko-KR": [
    "❄️ **2~100개** 사이의 메시지 수를 입력해 주세요.",
    "🫧 이 채널에서 **메시지 관리** 권한이 필요합니다.",
    "🫧 삭제할 수 있는 최근 메시지가 2개 미만입니다. 14일이 지난 메시지는 보존됩니다.",
    "🫧 삭제 가능한 최근 메시지가 2개 미만입니다. 14일이 지난 메시지는 보존됩니다.",
    "❄️ 선택한 메시지 중 일부는 **14일**이 지나 Discord에서 더 이상 삭제할 수 없습니다.\n\n🌸 안전을 위해 보존했습니다. 허용 기간 내 메시지만 삭제했습니다.",
    "🫧 채팅을 정리하지 못했습니다. 권한을 확인하고 다시 시도해 주세요."
  ],
  "zh-CN": [
    "❄️ 请输入 **2 到 100 条消息**之间的数量。",
    "🫧 我需要此频道的**管理消息**权限。",
    "🫧 找到的可删除近期消息不足 2 条。超过 14 天的消息会保留。",
    "🫧 可删除的近期消息不足 2 条。超过 14 天的消息会保留。",
    "❄️ 部分所选消息已超过 **14 天**，Discord 不再允许删除。\n\n🌸 为安全起见，这些消息已保留。仅删除了期限内的消息。",
    "🫧 无法清理聊天。请检查我的权限后重试。"
  ],
  "zh-TW": [
    "❄️ 請輸入 **2 到 100 則訊息**之間的數量。",
    "🫧 我需要此頻道的**管理訊息**權限。",
    "🫧 找到可刪除的近期訊息少於 2 則。超過 14 天的訊息會保留。",
    "🫧 可刪除的近期訊息少於 2 則。超過 14 天的訊息會保留。",
    "❄️ 部分選取的訊息已超過 **14 天**，Discord 不再允許刪除。\n\n🌸 為安全起見，這些訊息已保留。僅刪除了期限內的訊息。",
    "🫧 無法清理聊天。請檢查我的權限後再試一次。"
  ],
  "ru-RU": [
    "❄️ Укажите количество от **2 до 100 сообщений**.",
    "🫧 Мне нужно право **Управление сообщениями** в этом канале.",
    "🫧 Найдено менее 2 недавних сообщений, доступных для удаления. Сообщения старше 14 дней сохраняются.",
    "🫧 Можно удалить менее 2 недавних сообщений. Сообщения старше 14 дней сохраняются.",
    "❄️ Некоторые выбранные сообщения старше **14 дней**, поэтому Discord больше не позволяет их удалить.\n\n🌸 Они сохранены в целях безопасности. Удалены только сообщения в допустимый срок.",
    "🫧 Не удалось очистить чат. Проверьте мои разрешения и попробуйте снова."
  ],
  "ar-SA": [
    "❄️ أدخل عددًا بين **2 و100 رسالة**.",
    "🫧 أحتاج إلى صلاحية **إدارة الرسائل** في هذه القناة.",
    "🫧 عثرت على أقل من رسالتين حديثتين قابلتين للحذف. ستُحفظ الرسائل الأقدم من 14 يومًا.",
    "🫧 يتوفر أقل من رسالتين حديثتين للحذف. ستُحفظ الرسائل الأقدم من 14 يومًا.",
    "❄️ بعض الرسائل المحددة أقدم من **14 يومًا** ولم يعد Discord يسمح بحذفها.\n\n🌸 تم الاحتفاظ بها حفاظًا على السلامة. حُذفت الرسائل الواقعة ضمن المدة المسموحة فقط.",
    "🫧 تعذر تنظيف الدردشة. تحقق من أذوناتي وحاول مجددًا."
  ],
  "hi-IN": [
    "❄️ **2 से 100 संदेशों** के बीच संख्या दर्ज करें।",
    "🫧 इस चैनल में मुझे **Manage Messages** अनुमति चाहिए।",
    "🫧 हटाए जा सकने वाले हाल के संदेश 2 से कम मिले। 14 दिन से पुराने संदेश सुरक्षित रखे जाते हैं।",
    "🫧 हटाने योग्य हाल के संदेश 2 से कम हैं। 14 दिन से पुराने संदेश सुरक्षित रखे जाते हैं।",
    "❄️ चुने गए कुछ संदेश **14 दिन** से पुराने हैं और Discord अब उन्हें हटाने की अनुमति नहीं देता।\n\n🌸 सुरक्षा के लिए उन्हें सुरक्षित रखा गया। केवल अनुमत अवधि के संदेश हटाए गए।",
    "🫧 चैट साफ़ नहीं कर सकी। मेरी अनुमतियाँ जाँचें और फिर प्रयास करें।"
  ],
  "bn-IN": [
    "❄️ **২ থেকে ১০০টি বার্তার** মধ্যে একটি সংখ্যা দিন।",
    "🫧 এই চ্যানেলে আমার **Manage Messages** অনুমতি প্রয়োজন।",
    "🫧 মুছে ফেলার উপযোগী সাম্প্রতিক বার্তা ২টির কম পাওয়া গেছে। ১৪ দিনের বেশি পুরোনো বার্তা রাখা হয়।",
    "🫧 মুছে ফেলার উপযোগী সাম্প্রতিক বার্তা ২টির কম। ১৪ দিনের বেশি পুরোনো বার্তা রাখা হয়।",
    "❄️ নির্বাচিত কিছু বার্তা **১৪ দিনের** বেশি পুরোনো, তাই Discord সেগুলো আর মুছতে দেয় না।\n\n🌸 নিরাপত্তার জন্য সেগুলো রাখা হয়েছে। অনুমোদিত সময়ের বার্তাগুলোই শুধু মুছে ফেলা হয়েছে।",
    "🫧 চ্যাট পরিষ্কার করা যায়নি। আমার অনুমতি পরীক্ষা করে আবার চেষ্টা করুন।"
  ],
  "nl-NL": [
    "❄️ Geef een aantal tussen **2 en 100 berichten** op.",
    "🫧 Ik heb de machtiging **Berichten beheren** nodig in dit kanaal.",
    "🫧 Ik vond minder dan 2 recente berichten die verwijderd kunnen worden. Berichten ouder dan 14 dagen blijven bewaard.",
    "🫧 Er kunnen minder dan 2 recente berichten worden verwijderd. Berichten ouder dan 14 dagen blijven bewaard.",
    "❄️ Sommige geselecteerde berichten zijn ouder dan **14 dagen** en kunnen niet meer door Discord worden verwijderd.\n\n🌸 Ze zijn voor de veiligheid behouden. Alleen berichten binnen de toegestane termijn zijn verwijderd.",
    "🫧 Het chatkanaal kon niet worden opgeschoond. Controleer mijn machtigingen en probeer het opnieuw."
  ],
  "pl-PL": [
    "❄️ Podaj liczbę od **2 do 100 wiadomości**.",
    "🫧 Potrzebuję uprawnienia **Zarządzanie wiadomościami** na tym kanale.",
    "🫧 Znaleziono mniej niż 2 niedawne wiadomości możliwe do usunięcia. Wiadomości starsze niż 14 dni są zachowywane.",
    "🫧 Można usunąć mniej niż 2 niedawne wiadomości. Wiadomości starsze niż 14 dni są zachowywane.",
    "❄️ Niektóre wybrane wiadomości mają ponad **14 dni** i Discord nie pozwala już ich usuwać.\n\n🌸 Zostały zachowane ze względów bezpieczeństwa. Usunięto tylko wiadomości mieszczące się w dozwolonym terminie.",
    "🫧 Nie udało się wyczyścić czatu. Sprawdź moje uprawnienia i spróbuj ponownie."
  ],
  "tr-TR": [
    "❄️ **2 ile 100 mesaj** arasında bir sayı gir.",
    "🫧 Bu kanalda **Mesajları Yönet** iznine ihtiyacım var.",
    "🫧 Silinebilecek 2'den az yeni mesaj bulundu. 14 günden eski mesajlar korunur.",
    "🫧 Silinebilecek yeni mesaj sayısı 2'den az. 14 günden eski mesajlar korunur.",
    "❄️ Seçilen bazı mesajlar **14 günden** eski ve Discord artık bunların silinmesine izin vermiyor.\n\n🌸 Güvenlik için korundular. Yalnızca izin verilen süre içindeki mesajlar silindi.",
    "🫧 Sohbeti temizleyemedim. İzinlerimi kontrol edip tekrar dene."
  ],
  "uk-UA": [
    "❄️ Укажіть кількість від **2 до 100 повідомлень**.",
    "🫧 Мені потрібен дозвіл **Керування повідомленнями** в цьому каналі.",
    "🫧 Знайдено менше ніж 2 недавні повідомлення, які можна видалити. Повідомлення старші за 14 днів зберігаються.",
    "🫧 Можна видалити менше ніж 2 недавні повідомлення. Повідомлення старші за 14 днів зберігаються.",
    "❄️ Деякі вибрані повідомлення старші за **14 днів**, і Discord більше не дозволяє їх видаляти.\n\n🌸 Їх збережено з міркувань безпеки. Видалено лише повідомлення в межах дозволеного строку.",
    "🫧 Не вдалося очистити чат. Перевірте мої дозволи та спробуйте ще раз."
  ],
  "vi-VN": [
    "❄️ Nhập số lượng từ **2 đến 100 tin nhắn**.",
    "🫧 Tôi cần quyền **Quản lý tin nhắn** trong kênh này.",
    "🫧 Tìm thấy ít hơn 2 tin nhắn gần đây có thể xóa. Tin nhắn cũ hơn 14 ngày sẽ được giữ lại.",
    "🫧 Có ít hơn 2 tin nhắn gần đây có thể xóa. Tin nhắn cũ hơn 14 ngày sẽ được giữ lại.",
    "❄️ Một số tin nhắn được chọn đã quá **14 ngày** và Discord không còn cho phép xóa.\n\n🌸 Chúng được giữ lại để đảm bảo an toàn. Chỉ tin nhắn trong thời hạn cho phép mới bị xóa.",
    "🫧 Không thể dọn dẹp cuộc trò chuyện. Hãy kiểm tra quyền của tôi rồi thử lại."
  ],
  "th-TH": [
    "❄️ โปรดระบุจำนวนระหว่าง **2 ถึง 100 ข้อความ**",
    "🫧 ฉันต้องมีสิทธิ์ **จัดการข้อความ** ในช่องนี้",
    "🫧 พบข้อความล่าสุดที่ลบได้ไม่ถึง 2 ข้อความ ข้อความที่เกิน 14 วันจะถูกเก็บไว้",
    "🫧 มีข้อความล่าสุดที่ลบได้ไม่ถึง 2 ข้อความ ข้อความที่เกิน 14 วันจะถูกเก็บไว้",
    "❄️ ข้อความที่เลือกบางส่วนมีอายุเกิน **14 วัน** และ Discord ไม่อนุญาตให้ลบแล้ว\n\n🌸 เก็บข้อความเหล่านั้นไว้เพื่อความปลอดภัย ลบเฉพาะข้อความที่ยังอยู่ในช่วงเวลาที่อนุญาต",
    "🫧 ไม่สามารถล้างแชตได้ โปรดตรวจสอบสิทธิ์ของฉันแล้วลองอีกครั้ง"
  ],
  "id-ID": [
    "❄️ Masukkan jumlah antara **2 dan 100 pesan**.",
    "🫧 Aku memerlukan izin **Kelola Pesan** di kanal ini.",
    "🫧 Ditemukan kurang dari 2 pesan terbaru yang dapat dihapus. Pesan yang lebih lama dari 14 hari akan disimpan.",
    "🫧 Kurang dari 2 pesan terbaru dapat dihapus. Pesan yang lebih lama dari 14 hari akan disimpan.",
    "❄️ Beberapa pesan yang dipilih berusia lebih dari **14 hari** dan Discord tidak lagi mengizinkan penghapusannya.\n\n🌸 Pesan tersebut disimpan demi keamanan. Hanya pesan dalam batas waktu yang dihapus.",
    "🫧 Aku tidak dapat membersihkan obrolan. Periksa izinku lalu coba lagi."
  ],
  "ms-MY": [
    "❄️ Masukkan jumlah antara **2 hingga 100 mesej**.",
    "🫧 Saya memerlukan kebenaran **Urus Mesej** dalam saluran ini.",
    "🫧 Kurang daripada 2 mesej terkini yang boleh dipadam ditemui. Mesej melebihi 14 hari akan dikekalkan.",
    "🫧 Kurang daripada 2 mesej terkini boleh dipadam. Mesej melebihi 14 hari akan dikekalkan.",
    "❄️ Sesetengah mesej yang dipilih melebihi **14 hari** dan Discord tidak lagi membenarkan pemadamannya.\n\n🌸 Mesej tersebut dikekalkan demi keselamatan. Hanya mesej dalam tempoh yang dibenarkan dipadam.",
    "🫧 Saya tidak dapat membersihkan sembang. Semak kebenaran saya dan cuba lagi."
  ],
  "sv-SE": [
    "❄️ Ange ett antal mellan **2 och 100 meddelanden**.",
    "🫧 Jag behöver behörigheten **Hantera meddelanden** i den här kanalen.",
    "🫧 Jag hittade färre än 2 nya meddelanden som kan tas bort. Meddelanden äldre än 14 dagar sparas.",
    "🫧 Färre än 2 nya meddelanden kan tas bort. Meddelanden äldre än 14 dagar sparas.",
    "❄️ Vissa valda meddelanden är äldre än **14 dagar** och Discord tillåter inte längre att de tas bort.\n\n🌸 De sparades av säkerhetsskäl. Endast meddelanden inom den tillåtna tidsgränsen togs bort.",
    "🫧 Jag kunde inte rensa chatten. Kontrollera mina behörigheter och försök igen."
  ],
  "da-DK": [
    "❄️ Angiv et antal mellem **2 og 100 beskeder**.",
    "🫧 Jeg skal have tilladelsen **Administrer beskeder** i denne kanal.",
    "🫧 Jeg fandt færre end 2 nyere beskeder, der kan slettes. Beskeder ældre end 14 dage bevares.",
    "🫧 Færre end 2 nyere beskeder kan slettes. Beskeder ældre end 14 dage bevares.",
    "❄️ Nogle valgte beskeder er ældre end **14 dage**, og Discord tillader ikke længere, at de slettes.\n\n🌸 De blev bevaret af sikkerhedshensyn. Kun beskeder inden for den tilladte periode blev slettet.",
    "🫧 Jeg kunne ikke rydde chatten. Kontrollér mine tilladelser, og prøv igen."
  ],
  "fi-FI": [
    "❄️ Anna määrä väliltä **2–100 viestiä**.",
    "🫧 Tarvitsen tässä kanavassa **Viestien hallinta** -oikeuden.",
    "🫧 Löysin alle 2 tuoretta viestiä, jotka voidaan poistaa. Yli 14 päivää vanhat viestit säilytetään.",
    "🫧 Poistettavia tuoreita viestejä on alle 2. Yli 14 päivää vanhat viestit säilytetään.",
    "❄️ Osa valituista viesteistä on yli **14 päivää** vanhoja, eikä Discord enää salli niiden poistamista.\n\n🌸 Ne säilytettiin turvallisuussyistä. Vain sallitun ajan sisällä olevat viestit poistettiin.",
    "🫧 En voinut tyhjentää keskustelua. Tarkista oikeuteni ja yritä uudelleen."
  ]
};
for (const [locale, values] of Object.entries(CLEAR_MESSAGES)) CATALOG[locale] = Object.freeze({...CATALOG[locale], ...Object.fromEntries(CLEAR_KEYS.map((key,index)=>[key,values[index]]))});

function getMessage(language, key, variables = {}) {
  const template = CATALOG[language]?.[key] || CATALOG["pt-BR"][key] || key;
  return template.replace(/\{(count|channel)\}/g, (_, name) => String(variables[name] ?? ""));
}
module.exports = { CATALOG, getMessage };
