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

// The annual campaign changes at midnight in Japan, independent of the viewer's time zone.
const annualOpening = Date.parse('2026-01-01T00:00:00+09:00');
const annualRollover = Date.parse('2027-01-01T00:00:00+09:00');
const annualClosing = Date.parse('2027-01-06T00:00:00+09:00');
function fortuneYear(time = Date.now()) {
  return new Date(time + 9 * 60 * 60 * 1000).getUTCFullYear();
}

function watchFortuneCalendar(update) {
  let timer;
  function check() {
    clearTimeout(timer);
    const time = Date.now();
    update(time);
    const next = [annualOpening, annualRollover, annualClosing].find(boundary => boundary > time);
    if (next) timer = setTimeout(check, Math.min(next - time, 2147483647));
  }
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
}

(() => {
  const link = document.getElementById('new-year-fortune');
  if (!link) return;
  const labels = {
    ja: '2027年のおみくじを引く', en: 'Draw your 2027 New Year fortune',
    ko: '2027년 신년 운세 뽑기', zh: '抽取你的2027年新年签', id: 'Ambil ramalan Tahun Baru 2027',
    es: 'Descubre tu fortuna de Año Nuevo 2027', fr: 'Tirez votre fortune du Nouvel An 2027',
    it: 'Scopri la tua fortuna di Capodanno 2027', pt: 'Tire sua sorte de Ano-Novo 2027',
    de: 'Zieh dein Neujahrslos 2027', vi: 'Rút quẻ đầu năm 2027', th: 'เสี่ยงเซียมซีปีใหม่ 2027', 'zh-Hant': '抽取你的 2027 年新年籤',
  };
  const language = fortuneDeviceLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]);
  link.lang = language === 'zh' ? 'zh-CN' : language;
  watchFortuneCalendar(time => {
    link.textContent = '♡ ' + labels[language].replace('2027', fortuneYear(time)) + ' →';
    link.hidden = time < annualOpening || time >= annualClosing;
    link.style.display = link.hidden ? 'none' : 'block';
  });
})();
