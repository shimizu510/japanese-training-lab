// Shared by the fortune page and its link on the website homepage.
function fortuneDeviceLanguage(preferences) {
  const supported = ['ja', 'en', 'ko', 'zh', 'id', 'es', 'fr', 'it', 'pt', 'vi', 'th', 'de', 'zh-Hant'];
  return Array.from(preferences, locale => {
    const [base, ...subtags] = locale.toLowerCase().split('-');
    if (base === 'zh' && !subtags.includes('hans') &&
        subtags.some(tag => ['hant', 'tw', 'hk', 'mo'].includes(tag))) return 'zh-Hant';
    return base;
  })
    .find(code => supported.includes(code)) ?? 'en';
}

(() => {
  const link = document.getElementById('new-year-fortune');
  if (!link) return;
  const opening = new Date(2027, 0, 1);
  const closing = new Date(2027, 0, 6);
  const labels = {
    ja: '2027年のおみくじを引く', en: 'Draw your 2027 New Year fortune',
    ko: '2027년 신년 운세 뽑기', zh: '抽取你的2027年新年签', id: 'Ambil ramalan Tahun Baru 2027',
    es: 'Descubre tu fortuna de Año Nuevo 2027', fr: 'Tirez votre fortune du Nouvel An 2027',
    it: 'Scopri la tua fortuna di Capodanno 2027', pt: 'Tire sua sorte de Ano-Novo 2027',
    de: 'Zieh dein Neujahrslos 2027', vi: 'Rút quẻ đầu năm 2027', th: 'เสี่ยงเซียมซีปีใหม่ 2027', 'zh-Hant': '抽取你的 2027 年新年籤',
  };
  const language = fortuneDeviceLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]);
  link.lang = language === 'zh' ? 'zh-CN' : language;
  link.textContent = '♡ ' + labels[language] + ' →';
  let timer;
  function update() {
    clearTimeout(timer);
    const now = new Date();
    link.hidden = now < opening || now >= closing;
    link.style.display = link.hidden ? 'none' : 'block';
    if (now < closing) {
      const next = now < opening ? opening : closing;
      timer = setTimeout(update, Math.min(next - now + 100, 2147483647));
    }
  }
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
