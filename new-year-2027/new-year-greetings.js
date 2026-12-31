'use strict';

// The greeting is shown on arrival and reused verbatim in private shares.
const newYearGreetings = {
  ja: ['あけましておめでとう！', '今年もよろしくね！', 'よかったら、新年のおみくじも引いてみてね！', '新年のあいさつを送る'],
  en: ['Happy New Year!', 'Wishing you a wonderful year ahead!', 'Try drawing a Japanese New Year fortune!', 'Send New Year wishes'],
  ko: ['새해 복 많이 받으세요!', '올해도 잘 부탁해요!', '일본 새해 운세도 뽑아 보세요!', '새해 인사 보내기'],
  zh: ['新年快乐！', '祝你新的一年顺心如意！', '也来抽一支日本新年签吧！', '发送新年祝福'],
  'zh-Hant': ['新年快樂！', '祝你新的一年順心如意！', '也來抽一支日本新年籤吧！', '傳送新年祝福'],
  id: ['Selamat Tahun Baru!', 'Semoga tahun ini menyenangkan untukmu!', 'Yuk, coba tarik omikuji Tahun Baru Jepang!', 'Kirim ucapan Tahun Baru'],
  es: ['¡Feliz Año Nuevo!', '¡Que tengas un año maravilloso!', '¡Anímate a sacar un omikuji japonés de Año Nuevo!', 'Envía un saludo de Año Nuevo'],
  fr: ['Bonne année !', 'Je te souhaite une année merveilleuse !', 'Tire aussi un omikuji, un petit présage japonais du Nouvel An !', 'Envoie tes vœux de Nouvel An'],
  it: ['Buon anno!', 'Ti auguro un anno meraviglioso!', 'Prova anche a pescare un omikuji giapponese di Capodanno!', 'Invia gli auguri di buon anno'],
  pt: ['Feliz Ano Novo!', 'Que você tenha um ano maravilhoso!', 'Que tal tirar um omikuji japonês de Ano Novo?', 'Envie seus votos de Ano Novo'],
  vi: ['Chúc mừng năm mới!', 'Chúc bạn một năm mới thật tuyệt vời!', 'Thử rút quẻ đầu năm kiểu Nhật nhé!', 'Gửi lời chúc năm mới'],
  th: ['สวัสดีปีใหม่!', 'ขอให้ปีนี้เป็นปีที่ดีสำหรับคุณ!', 'ลองเสี่ยงเซียมซีปีใหม่แบบญี่ปุ่นดูนะ!', 'ส่งคำอวยพรปีใหม่'],
  de: ['Frohes neues Jahr!', 'Ich wünsche dir ein wundervolles Jahr!', 'Zieh doch auch ein japanisches Neujahrslos!', 'Neujahrsgrüße verschicken'],
};

const editNewYearWish = {
  ja: '送るひとことを編集',
  en: 'Edit your New Year message',
  ko: '보낼 새해 인사 수정',
  zh: '编辑要发送的新年祝福',
  'zh-Hant': '編輯要傳送的新年祝福',
  id: 'Edit ucapan Tahun Baru',
  es: 'Edita tu saludo de Año Nuevo',
  fr: 'Modifie ton message de Nouvel An',
  it: 'Modifica il tuo augurio di buon anno',
  pt: 'Edite sua mensagem de Ano Novo',
  vi: 'Sửa lời chúc năm mới',
  th: 'แก้ไขข้อความอวยพรปีใหม่',
  de: 'Neujahrsgruß bearbeiten',
};

const appFortuneDetails = {
  ja: 'アプリで運勢をさらに詳しく見る',
  en: 'See more fortune details in DraMap',
  ko: 'DraMap 앱에서 운세 더 자세히 보기',
  zh: '在 DraMap 中查看更详细的运势',
  'zh-Hant': '在 DraMap 中查看更詳細的運勢',
  id: 'Lihat detail ramalan di DraMap',
  es: 'Ver más detalles de mi fortuna en DraMap',
  fr: 'Voir plus de détails sur ma fortune dans DraMap',
  it: 'Scopri di più sulla tua fortuna in DraMap',
  pt: 'Veja mais detalhes da sua sorte no DraMap',
  vi: 'Xem vận may chi tiết hơn trong DraMap',
  th: 'ดูคำทำนายเพิ่มเติมใน DraMap',
  de: 'Mehr über dein Glückslos in DraMap erfahren',
};

const shortSenderName = {
  ja: 'お名前', en: 'Your name', ko: '이름', zh: '你的名字', 'zh-Hant': '你的名字',
  id: 'Nama', es: 'Tu nombre', fr: 'Ton prénom', it: 'Il tuo nome', pt: 'Seu nome',
  vi: 'Tên của bạn', th: 'ชื่อของคุณ', de: 'Dein Name',
};

const shortFortunePost = {
  ja: 'Xでシェア', en: 'Share on X', ko: 'X로 공유', zh: '分享到 X', 'zh-Hant': '分享到 X',
  id: 'Bagikan ke X', es: 'Compartir en X', fr: 'Partager sur X', it: 'Condividi su X',
  pt: 'Partilhar no X', vi: 'Chia sẻ trên X', th: 'แชร์บน X', de: 'Auf X teilen',
};

const fortuneResultCopied = {
  ja: '運勢と詳しい結果をコピーしました',
  en: 'Fortune and details copied',
  ko: '운세와 상세 내용을 복사했어요',
  zh: '已复制运势和详细内容',
  'zh-Hant': '已複製運勢和詳細內容',
  id: 'Ramalan dan detail disalin',
  es: 'Fortuna y detalles copiados',
  fr: 'Fortune et détails copiés',
  it: 'Fortuna e dettagli copiati',
  pt: 'Sorte e detalhes copiados',
  vi: 'Đã sao chép quẻ và nội dung chi tiết',
  th: 'คัดลอกคำทำนายและรายละเอียดแล้ว',
  de: 'Glückslos und Details kopiert',
};

const shareLanguageLabel = {
  ja: '送信言語', en: 'Language', ko: '보낼 언어', zh: '发送语言', 'zh-Hant': '傳送語言',
  id: 'Bahasa', es: 'Idioma', fr: 'Langue', it: 'Lingua', pt: 'Idioma',
  vi: 'Ngôn ngữ', th: 'ภาษา', de: 'Sprache',
};
const shareLanguageNames = {
  ja: '日本語', en: 'English', ko: '한국어', zh: '简体中文', 'zh-Hant': '繁體中文',
  id: 'Bahasa Indonesia', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português',
  vi: 'Tiếng Việt', th: 'ไทย', de: 'Deutsch',
};

// Instructions belong to the person composing the card, independent of the gift language.
const lineSharingHelp = {
  ja: ['LINEが開かないとき', '文面とリンクをコピーして、LINEを開き、トークに貼り付けてください。'],
  en: ['If LINE won’t open', 'Copy the message and link, then open LINE and paste them into a chat.'],
  ko: ['LINE이 열리지 않나요?', '메시지와 링크를 복사한 후 LINE을 열고 대화방에 붙여넣으세요.'],
  zh: ['无法打开 LINE？', '复制消息和链接，然后打开 LINE，粘贴到聊天中。'],
  'zh-Hant': ['無法開啟 LINE？', '複製訊息和連結，再開啟 LINE，貼到聊天室。'],
  id: ['LINE tidak terbuka?', 'Salin pesan dan tautan, lalu buka LINE dan tempelkan di obrolan.'],
  es: ['¿No se abre LINE?', 'Copia el mensaje y el enlace, abre LINE y pégalos en un chat.'],
  fr: ['LINE ne s’ouvre pas ?', 'Copie le message et le lien, puis ouvre LINE et colle-les dans une discussion.'],
  it: ['LINE non si apre?', 'Copia il messaggio e il link, poi apri LINE e incollali in una chat.'],
  pt: ['O LINE não abre?', 'Copie a mensagem e o link, abra o LINE e cole na conversa.'],
  vi: ['Không mở được LINE?', 'Sao chép lời nhắn và liên kết, sau đó mở LINE và dán vào cuộc trò chuyện.'],
  th: ['เปิด LINE ไม่ได้ใช่ไหม', 'คัดลอกข้อความและลิงก์ แล้วเปิด LINE และวางในแชต'],
  de: ['LINE öffnet sich nicht?', 'Kopiere die Nachricht und den Link, öffne LINE und füge beides in einen Chat ein.'],
};

const tapSheepPrompt = {
  ja: '羊をタップしてみて！',
  en: 'Tap the sheep!',
  ko: '양을 눌러 보세요!',
  zh: '点一下小羊试试！',
  'zh-Hant': '點一下小羊試試！',
  id: 'Coba ketuk dombanya!',
  es: '¡Toca la ovejita!',
  fr: 'Touche le petit mouton !',
  it: 'Tocca la pecorella!',
  pt: 'Toque na ovelhinha!',
  vi: 'Chạm thử vào chú cừu nhé!',
  th: 'ลองแตะที่ลูกแกะดูสิ!',
  de: 'Tippe auf das Schäfchen!',
};

function newYearGreetingHeading(locale, from) {
  const headings = {
    ja: from ? `${from}からの新年のご挨拶` : '新年のご挨拶',
    en: from ? `New Year greetings from ${from}` : 'New Year greetings',
    ko: from ? `${from} 님이 보낸 새해 인사` : '새해 인사',
    zh: from ? `来自${from}的新年问候` : '新年问候',
    'zh-Hant': from ? `來自${from}的新年問候` : '新年問候',
    id: from ? `Salam Tahun Baru dari ${from}` : 'Salam Tahun Baru',
    es: from ? `Saludos de Año Nuevo de ${from}` : 'Saludos de Año Nuevo',
    fr: from ? `Vœux de Nouvel An de la part de ${from}` : 'Vœux de Nouvel An',
    it: from ? `Auguri di buon anno da ${from}` : 'Auguri di buon anno',
    pt: from ? `Saudações de Ano Novo de ${from}` : 'Saudações de Ano Novo',
    vi: from ? `Lời chúc năm mới từ ${from}` : 'Lời chúc năm mới',
    th: from ? `คำอวยพรปีใหม่จาก ${from}` : 'คำอวยพรปีใหม่',
    de: from ? `Neujahrsgrüße von ${from}` : 'Neujahrsgrüße',
  };
  return headings[locale] || headings.en;
}
