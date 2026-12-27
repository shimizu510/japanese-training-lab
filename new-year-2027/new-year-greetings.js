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
