'use strict';

const moonCopy = {
  ja: ['月の手紙', 'あなたの願いが、月の光にのって届きますように。'],
  en: ['Moon letter', 'May the moonlight carry your wish.'],
  ko: ['달빛 편지', '달빛을 타고 소원이 전해지길 바라요.'],
  zh: ['月光来信', '愿月光捎去你的心愿。'],
  'zh-Hant': ['月光來信', '願月光捎去你的心願。'],
  id: ['Surat bulan', 'Semoga cahaya bulan membawa harapanmu.'],
  es: ['Carta lunar', 'Que la luz de la luna lleve tu deseo.'],
  fr: ['Lettre lunaire', 'Que le clair de lune porte ton souhait.'],
  it: ['Lettera lunare', 'Che la luce della luna porti il tuo desiderio.'],
  pt: ['Carta da Lua', 'Que o luar leve o seu desejo.'],
  vi: ['Thư trăng', 'Mong ánh trăng mang điều ước của bạn đi xa.'],
  th: ['จดหมายจากจันทร์', 'ขอให้แสงจันทร์พาคำอธิษฐานของคุณไปถึงจุดหมาย'],
  de: ['Mondbrief', 'Möge das Mondlicht deinen Wunsch weitertragen.'],
};
const themes = {
  sheep: { label: ['Sheep', 'ひつじ'], wash: '#f8dfe8', accent: '#a13c68' },
  sakura: { label: ['Sakura', 'さくら'], wash: '#f9d9e6', accent: '#a43763' },
  moon: { wash: '#e7e9ff', accent: '#494280' },
};
const fortunes = {
  great: ['大吉 · Great luck', '大吉'],
  good: ['吉 · Good luck', '吉'],
  middle: ['中吉 · Moderate luck', '中吉'],
  little: ['小吉 · A little luck', '小吉'],
  future: ['末吉 · Luck ahead', '末吉'],
};
const options = new URLSearchParams(location.search);
// Keep accepting compact gifts already sent, alongside the original named fields.
function cardParameters(fragment) {
  // Previous gifts, app links and shared results use ordinary URL parameters.
  if (!fragment.startsWith('1.')) return new URLSearchParams(fragment);
  try {
    const raw = atob(fragment.slice(2).replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(raw, character => character.charCodeAt(0));
    const fields = new TextDecoder('utf-8', { fatal: true }).decode(bytes).split('\n');
    if (fields.length !== 4) return new URLSearchParams();
    const [theme, locale, from, wish] = fields;
    return new URLSearchParams({ theme, gift: '1', 'share-lang': locale, from, wish });
  } catch {
    return new URLSearchParams();
  }
}

const envelope = cardParameters(location.hash.slice(1));
const requestedShareLanguage = envelope.get('share-lang');
const deviceLanguage = fortuneDeviceLanguage([
  ...(location.protocol === 'file:' && options.has('language') ? [options.get('language')] : []),
  ...(navigator.languages?.length ? navigator.languages : [navigator.language]),
]);
const language = location.protocol !== 'file:' && envelope.get('gift') === '1' &&
  Object.hasOwn(newYearGreetings, requestedShareLanguage) ? requestedShareLanguage : deviceLanguage;
const extraFortuneInterface = {
  vi: vietnameseFortuneInterface,
  th: thaiFortuneInterface,
  de: germanFortuneInterface,
  'zh-Hant': traditionalChineseFortuneInterface,
};
const local = (en, ja, locale = language) => {
  if (locale === 'ja') return ja;
  const asian = fortuneInterface[en]?.[['ko', 'zh', 'id'].indexOf(locale)];
  const european = europeanFortuneInterface[en]?.[['es', 'fr', 'it', 'pt'].indexOf(locale)];
  return asian ?? european ?? extraFortuneInterface[locale]?.[en] ?? en;
};
const byId = id => document.getElementById(id);
const publicPage = 'https://shimizu510.github.io/japanese-training-lab/new-year-2027/';
const bundledCard = location.protocol === 'file:';
const localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const now = Date.now();
const inSeason = now >= annualOpening;

const inApp = bundledCard && (window.draMapNewYearCard === true ||
  new URLSearchParams(location.search).get('app') === '1');
const daily = inApp && options.has('daily');
const [annualLabel, annualGift, allowance, webGift, tapFortune] = fortuneRewards[language];
const [greetingTitle, greetingWish, fortuneInvitation, sendGreeting] = newYearGreetings[language];
const archive = inApp && (options.has('archive') || daily);
const canSelectTheme = inApp && !daily;
document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
byId('fortune-nav').setAttribute('aria-label', local('TikTok and DraMap', 'TikTokとDraMap'));
byId('themes').setAttribute('aria-label', local('Choose an animation', '動画を選ぶ'));
function annualTitle(year) {
  return local('2027 New Year Fortune', '2027年のおみくじ').replace('2027', year);
}
document.title = daily ? local("Today's fortune", '本日の運勢') : annualTitle(fortuneYear());
byId('talk').textContent = local('Talk on TikTok', 'TikTokで会おう');
if (inApp) {
  byId('learn').textContent = local('Learn in App', 'アプリで学ぶ');
} else {
  const footerLabels = {
    ja: ['YUJI @ 日本', '日本語をアプリで学ぼう'],
    en: ['YUJI @ JAPAN', 'Learn Japanese in the app'],
    ko: ['YUJI @ 일본', '앱에서 일본어 배우기'],
    zh: ['YUJI @ 日本', '在应用里学日语'],
    'zh-Hant': ['YUJI @ 日本', '在 App 裡學日文'],
    id: ['YUJI @ JEPANG', 'Belajar bahasa Jepang di aplikasi'],
    es: ['YUJI @ JAPÓN', 'Aprende japonés en la app'],
    fr: ['YUJI @ JAPON', 'Apprends le japonais dans l’appli'],
    it: ['YUJI @ GIAPPONE', 'Impara il giapponese nell’app'],
    pt: ['YUJI @ JAPÃO', 'Aprenda japonês no app'],
    vi: ['YUJI @ NHẬT BẢN', 'Học tiếng Nhật trên ứng dụng'],
    th: ['YUJI @ ญี่ปุ่น', 'เรียนภาษาญี่ปุ่นในแอป'],
    de: ['YUJI @ JAPAN', 'Lerne Japanisch in der App'],
  };
  const [creator, learn] = footerLabels[language] ?? footerLabels.en;
  byId('footer-creator').textContent = creator;
  byId('learn').textContent = learn;
  const footer = byId('fortune-nav');
  footer.classList.add('web-card-nav');
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--bottom-bar', footer.offsetHeight + 'px');
    }).observe(footer);
  }
}
const offer = webFortuneCopy[language];
if (!inApp) {
  const appAction = byId('more-designs');
  appAction.textContent = appFortuneDetails[language];
  byId('benefits').replaceChildren(...[offer.details, offer.send, offer.save, offer.daily].map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}
let updateAppLinks;
if (inApp) {
  byId('app-link').href = 'dramap-new-year://continue';
} else {
  updateAppLinks = setupAppLinks();
}

function setupAppLinks() {
  const ua = navigator.userAgent;
  const android = /Android/i.test(ua);
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const store = byId(android ? 'android-store' : 'ios-store');
  const stores = byId('stores');
  const embedded = /TikTok|musical_ly|BytedanceWebview|trill|Instagram|FBAN|FBAV|Line\//i.test(ua);
  const links = [byId('more-designs'), byId('app-link')];
  const appURL = 'adventure3d2://new-year-2027';
  if (android || ios) {
    byId(android ? 'ios-store' : 'android-store').hidden = true;
    byId('browser-help').textContent = embedded
      ? local('If DraMap doesn’t open, try Safari or Chrome.', 'DraMapが開かないときはSafariまたはChromeでお試しください。')
      : local('Need DraMap? Install or update it here.', '未インストールの方、アップデートはこちら');
  }

  if (!android && !ios) {
    byId('browser-help').textContent = local('Get DraMap', 'DraMapをダウンロード');
  }

  // A browser timer cannot distinguish a missing app from a pending “Open?” dialog.
  // Keep the store available as a separate, explicit choice.
  for (const link of links) {
    link.onclick = event => {
      stores.hidden = false;
      if (!android && !ios) {
        event.preventDefault();
        stores.scrollIntoView({ block: 'nearest' });
      }
    };
  }
  const update = (theme, fortune, ticket, year) => {
    const query = fortune ? '?' + new URLSearchParams({theme, fortune, ticket, year}) : '';
    const deepLink = appURL + query;
    for (const link of links) {
      if (android) {
        link.href = 'intent://new-year-2027' + query + '#Intent;scheme=adventure3d2;package=com.dramabirthquest.android;' +
          'S.browser_fallback_url=' + encodeURIComponent(store.href) + ';end';
      } else if (ios) {
        link.href = deepLink;
      }
    }
    if (embedded) stores.hidden = false;
  };
  update();
  return update;
}
if (inSeason || inApp || localPreview) {
  byId('card').hidden = false;
  startCard();
} else {
  byId('closed-title').textContent = annualTitle(fortuneYear());
  byId('closed-message').textContent = now < annualOpening
    ? local('Open January 1–5, 2027.', '2027年1月1日〜5日に公開します。')
    : local('The New Year event has ended.', 'お正月のおみくじは終了しました。');
  byId('closed').hidden = false;
}

function startCard() {
  byId('card').classList.toggle('daily-result', daily);
  // Only TikTok changes the playback and LINE handoff. Other WebViews keep their normal behavior.
  const inTikTok = !inApp && /TikTok|musical_ly|com\.zhiliaoapp\.musically|\btrill(?:\b|_)/i.test(navigator.userAgent);
  const poster = byId('poster');
  const video = byId('animation');
  if (inTikTok) video.remove();
  const primary = byId('primary');
  const name = byId('name');
  const copyLink = byId('copy-link');
  const feedback = byId('feedback');
  const defaultTheme = 'sheep';
  let theme = defaultTheme;
  let fortune;
  let ticket = 0;
  let year = fortuneYear();
  let shared = false;
  let publicResult = false;
  let screenYear = year;
  let savedParameters;
  let confirmedParameters;
  const saved = byId('saved');
  const dailyNotice = byId('daily-notice');
  dailyNotice.textContent = dailyFortuneNotice[language];
  const showProfileDirections = () => {
    const signedIn = options.get('signedIn') === '1';
    saved.textContent = fortuneProfileCopy[language][signedIn ? 1 : 0];
    saved.hidden = false;
  };
  const gold = byId('gold');
  const resultSharing = byId('result-sharing');
  const shareOther = byId('secondary');
  const copyMessage = byId('copy');
  if (!daily) byId('card').classList.add('annual-fortune');
  if (inApp) byId('reading').after(resultSharing);
  else {
    byId('reading').after(byId('more-designs'), resultSharing);
    byId('app-offer').prepend(gold);
  }
  const shareX = byId('share-x');
  const [postButton, postTemplate] = fortunePostCopy[language];
  shareX.textContent = postButton;
  const annual = byId('annual-draw');
  annual.textContent = annualLabel;
  annual.onclick = () => { location.href = 'dramap-new-year://annual'; };
  let dailyRequested = false;
  if (inApp) window.draMapGoldReceived = () => {
    gold.textContent = daily ? allowance : annualGift;
    gold.hidden = false;
  };
  if (inApp) window.draMapFortuneSaved = () => {
    confirmedParameters = savedParameters;
    showProfileDirections();
  };
  let mode;
  let animationTimer;
  let sender;
  let previousRecipient;
  let receivedWish = '';
  const wishInput = byId('share-wish');
  const shareLanguage = byId('share-language');
  const outgoingLanguage = () => shareLanguage.value || deviceLanguage;
  const wishStorageKey = () => 'dramap.newYear2027.wish.' + outgoingLanguage();
  const defaultWish = () => newYearGreetings[outgoingLanguage()][1];

  const wishLimit = 288;
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(language, { granularity: 'grapheme' }) : null;

  function wishCharacters(text) {
    return segmenter ? Array.from(segmenter.segment(text), part => part.segment) : Array.from(text);
  }

  function cleanWish(value) {
    const text = (value || '').replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]/g, ' ').trim();
    return wishCharacters(text).slice(0, wishLimit).join('');
  }

  if (!daily) {
    shareLanguage.setAttribute('aria-label', shareLanguageLabel[language]);
    shareLanguage.add(new Option(shareLanguageLabel[language], ''));
    for (const [code, label] of Object.entries(shareLanguageNames)) {
      const choice = new Option(label, code);
      choice.lang = code;
      shareLanguage.add(choice);
    }
    shareLanguage.hidden = false;

    const remaining = byId('wish-remaining');
    const remainingLabel = {
      ja: '残り{n}文字', en: '{n} characters left', ko: '남은 글자 수 {n}자',
      zh: '还可输入{n}字', 'zh-Hant': '還可輸入{n}字', id: 'Sisa {n} karakter',
      es: 'Quedan {n} caracteres', fr: '{n} caractères restants', it: '{n} caratteri rimasti',
      pt: 'Restam {n} caracteres', vi: 'Còn {n} ký tự', th: 'เหลือ {n} ตัวอักษร',
      de: 'Noch {n} Zeichen',
    };
    let composing = false;
    let compositionEnded = -Infinity;

    function resizeWish() {
      wishInput.style.height = 'auto';
      wishInput.style.height = wishInput.scrollHeight + 'px';
    }

    function updateWish() {
      const characters = wishCharacters(wishInput.value);
      if (!composing && characters.length > wishLimit) {
        // Keep the text after the caret when inserting into an existing message.
        const end = wishInput.selectionEnd;
        const suffix = wishInput.value.slice(end);
        const prefix = wishCharacters(wishInput.value.slice(0, end));
        const keep = Math.max(0, prefix.length - (characters.length - wishLimit));
        const start = prefix.slice(0, keep).join('');
        wishInput.value = start + suffix;
        wishInput.setSelectionRange(start.length, start.length);
      }
      const left = Math.max(0, wishLimit - characters.length);
      remaining.value = (remainingLabel[language] || remainingLabel.en).replace('{n}', left);
      resizeWish();
    }

    function loadWish() {
      let previousWish;
      try { previousWish = cleanWish(localStorage.getItem(wishStorageKey())); } catch {}
      wishInput.value = previousWish || defaultWish();
      wishInput.placeholder = defaultWish();
      wishInput.lang = outgoingLanguage();
      wishInput.setAttribute('aria-label', editNewYearWish[language]);
      feedback.hidden = copyLink.hidden = true;
      updateWish();
    }
    byId('wish-editor').hidden = false;
    loadWish();
    shareLanguage.addEventListener('change', loadWish);
    // The form starts hidden and its width also changes between card modes.
    let lastWidth = 0;
    new ResizeObserver(([entry]) => {
      if (entry.contentRect.width !== lastWidth) {
        lastWidth = entry.contentRect.width;
        resizeWish();
      }
    }).observe(wishInput);

    function saveWish() {
      updateWish();
      if (composing) return;
      const wish = cleanWish(wishInput.value);
      try {
        if (wish && wish !== defaultWish()) localStorage.setItem(wishStorageKey(), wish);
        else localStorage.removeItem(wishStorageKey());
      } catch {}
      feedback.hidden = copyLink.hidden = true;
    }
    wishInput.addEventListener('input', saveWish);
    wishInput.addEventListener('compositionstart', () => { composing = true; });
    wishInput.addEventListener('compositionend', event => {
      composing = false;
      compositionEnded = event.timeStamp;
      saveWish();
    });
    wishInput.addEventListener('blur', () => {
      if (!cleanWish(wishInput.value)) wishInput.value = defaultWish();
      updateWish();
    });
    function finishWish(event) {
      event.preventDefault();
      // Safari can end composition immediately before reporting the same Enter.
      if (!composing && !event.isComposing && event.timeStamp - compositionEnded > 50) wishInput.blur();
    }
    wishInput.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !composing && !event.isComposing && event.keyCode !== 229) finishWish(event);
    });
    wishInput.addEventListener('beforeinput', event => {
      if (event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph') finishWish(event);
    });
    // Keep pasted paragraphs consistent with the single paragraph used in gift links.
    wishInput.addEventListener('paste', event => {
      const text = event.clipboardData?.getData('text/plain');
      if (!text || !/[\r\n]/.test(text)) return;
      event.preventDefault();
      wishInput.setRangeText(text.replace(/\r\n?|\n/g, ' '), wishInput.selectionStart, wishInput.selectionEnd, 'end');
      saveWish();
    });

    function moveToEnd() {
      const end = wishInput.value.length;
      wishInput.setSelectionRange(end, end);
    }
    let openingEditor = false;
    wishInput.addEventListener('pointerdown', () => {
      openingEditor = document.activeElement !== wishInput;
    });
    wishInput.addEventListener('focus', moveToEnd);
    wishInput.addEventListener('click', () => {
      if (openingEditor) moveToEnd();
      openingEditor = false;
    });
    byId('wish-editor').querySelector('label').addEventListener('click', event => {
      event.preventDefault();
      wishInput.focus();
      moveToEnd();
    });
  }

  function nickname(value) {
    const clean = (value || '').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ').trim();
    return Array.from(clean).slice(0, 32).join('');
  }

  // Keep the received signature separate from the person composing the next gift.
  try { name.value = nickname(localStorage.getItem('dramap.newYear2027.sender')); } catch {}
  name.oninput = () => {
    feedback.hidden = copyLink.hidden = true;
  };
  const reading = byId('reading');
  const [detailsLabel, shareLabel] = annualReadingCopy[language];
  const whatsapp = byId('whatsapp');
  byId('line').setAttribute('aria-label', shareLabel.replace('{app}', 'LINE'));
  whatsapp.setAttribute('aria-label', shareLabel.replace('{app}', 'WhatsApp'));
  byId('reading-label').textContent = detailsLabel;

  let displayedReading;

  function renderReading() {
    const reading = fortuneReading(fortune, ticket);
    const { summary, topics } = translatedFortuneReading(fortune, reading, language);
    const paragraphs = daily ? [] : annualReadingParagraphs(language, fortune, reading, summary);
    displayedReading = { summary, topics, paragraphs };
    byId('overall').textContent = summary;
    byId('annual-reading').replaceChildren(...paragraphs.map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    byId('topics').replaceChildren(...topics.slice(0, inApp ? topics.length : 5).map(topic => {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = topic.title;
      const stars = document.createElement('span');
      stars.className = 'topic-stars';
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', local('Stars: {n}/5', '星 {n}/5').replace('{n}', topic.stars));
      stars.textContent = '★'.repeat(topic.stars) + '☆'.repeat(5 - topic.stars);
      const message = document.createElement('p');
      message.textContent = topic.message;
      item.append(title, stars, message);
      return item;
    }));
  }

  byId('send').setAttribute('aria-label', sendGreeting);
  name.placeholder = local('Your name (optional)', 'あなたの名前（任意）');
  name.setAttribute('aria-label', name.placeholder);
  if (!daily) name.placeholder = shortSenderName[language];
  byId('line').textContent = local('Send via LINE', 'LINEで送る');
  byId('secondary').textContent = local('Other apps', 'ほかのアプリで送る');
  byId('copy').textContent = local('Copy message', '文面をコピー');
  byId('copy-link').setAttribute('aria-label', local('Share message', '共有するメッセージ'));

  const sparks = byId('greeting-sparks');
  const themePicker = byId('themes');
  if (!archive && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const stars = Array.from({ length: 48 }, (_, index) => {
      const star = document.createElement('i');
      const side = index % 2 === 0 ? -1 : 1;
      const flash = index % 8 < 2;
      const distance = flash ? 34 + index % 12 : 8 + (index * 13 % 38);
      const height = flash ? -19 + index * 3 % 56 : -27 + index * 17 % 96;
      star.className = flash ? 'greeting-flare' : index % 3 === 0 ? 'greeting-glint' : 'greeting-dust';
      star.style.setProperty('--x', side * distance + 'cqw');
      star.style.setProperty('--y', height + 'cqw');
      star.style.setProperty('--size', (flash ? 34 + index % 13 : 5 + index * 7 % 15) + 'px');
      star.style.setProperty('--delay', (.35 + index * .046) + 's');
      return star;
    });
    sparks.append(...stars);
  }

  function showMode(next) {
    mode = next;
    const design = themes[theme];
    const drawn = mode === 'drawn';
    const ready = mode === 'ready';
    const greeting = !archive && ready;
    byId('card').dataset.mode = next;
    byId('card').classList.toggle('has-greeting', greeting);
    sparks.hidden = !greeting;
    byId('new-year-wish').hidden = !greeting;
    byId('fortune-invitation').hidden = !greeting;
    byId('card').classList.toggle('has-result', drawn);
    document.documentElement.style.setProperty('--wash', design.wash);
    document.documentElement.style.setProperty('--accent', design.accent);
    poster.src = theme + (drawn ? '-result.jpg' : '.jpg');
    poster.alt = theme === 'moon' ? moonCopy[language][0] : local(...design.label);
    themePicker.hidden = !canSelectTheme || (!ready && !drawn);
    if (canSelectTheme) {
      if (drawn) resultSharing.after(themePicker);
      else byId('send').before(themePicker);
    }
    for (const button of themePicker.children) {
      button.setAttribute('aria-pressed', String(button.dataset.theme === theme));
    }
    byId('app-offer').hidden = inApp || !drawn;
    byId('more-designs').hidden = inApp || !drawn;
    updateAppLinks?.(theme, publicResult ? null : fortune, ticket, year);
    reading.hidden = !drawn;
    shareX.hidden = !drawn || daily;
    if (!daily) {
      resultSharing.hidden = !drawn;
      if (drawn) {
        resultSharing.append(shareOther, copyMessage, shareX, shareLanguage);
        resultSharing.after(feedback, copyLink);
      } else {
        byId('send').append(shareOther, copyMessage, shareLanguage, feedback, copyLink);
      }
      shareX.setAttribute('aria-label', postButton);
      shareX.textContent = shortFortunePost[language];
    }
    if (drawn) renderReading();
    if (inApp) {
      byId('themes').setAttribute('aria-label', drawn
        ? local('Replay with the same fortune', '同じ運勢で別の動画を見る')
        : local('Choose an animation', '動画を選ぶ'));
    }
    if (!inTikTok) video.hidden = mode !== 'playing';
    byId('result').hidden = !drawn;
    dailyNotice.hidden = !drawn || !inApp || daily;
    byId('send').hidden = (!drawn && !greeting) || daily;
    saved.hidden = true;
    gold.hidden = !drawn || (!inApp && (publicResult || year !== fortuneYear()));
    if (drawn && !inApp && !publicResult) {
      gold.textContent = webGift;
    } else if (!gold.textContent) {
      gold.hidden = true;
    }
    annual.hidden = !drawn || !daily || options.get('annualDrawn') === String(fortuneYear());
    if (drawn && daily && !dailyRequested) {
      dailyRequested = true;
      const requestAllowance = () => { location.href = 'dramap-new-year://daily'; };
      if (document.readyState === 'complete') requestAllowance();
      else window.addEventListener('load', requestAllowance, { once: true });
    }
    if (drawn && inApp && !daily) {
      const parameters = new URLSearchParams({theme, fortune, ticket, year}).toString();
      if (parameters !== savedParameters) {
        savedParameters = parameters;
        const saveResult = () => {
          if (savedParameters === parameters) location.href = 'dramap-new-year://save?' + parameters;
        };
        if (document.readyState === 'complete') saveResult();
        else window.addEventListener('load', saveResult, { once: true });
      } else if (confirmedParameters === parameters) {
        window.draMapFortuneSaved();
      }
    }
    byId('sender').hidden = !sender;
    byId('sender').textContent = sender ? local('From {name}', '{name}より').replace('{name}', () => sender) : '';
    byId('sender').classList.toggle('long-name', sender.length > 11);
    document.title = daily ? local("Today's fortune", '本日の運勢') : annualTitle(year);
    let title = annualTitle(year);
    if (daily) title = local("Today's fortune", '本日の運勢');
    else if (!archive && drawn && year === 2027) title = local('Happy New Year!', 'あけましておめでとう！');
    else if (!archive && !drawn && sender) title = local('A New Year surprise', '新年の贈りものです');
    else if (!archive && !drawn && year === 2027) title = local('A New Year surprise for you', '新年のサプライズが届きました');
    byId('title').textContent = greeting ? greetingTitle : title;
    byId('new-year-wish').textContent = receivedWish || greetingWish;
    byId('new-year-wish').classList.toggle('custom-wish', Boolean(receivedWish));
    byId('fortune-invitation').textContent = fortuneInvitation;
    if (greeting) document.title = greetingTitle;
    byId('recipient').hidden = !previousRecipient;
    byId('recipient').textContent = local('For {name}', '{name} さんへ').replace('{name}', () => previousRecipient);
    byId('fortune').textContent = drawn ? local(...fortunes[fortune]) : '';
    byId('year-mark').textContent = daily ? '' : String(greeting ? Math.max(2027, year) : year);
    byId('year-mark').hidden = daily || archive || mode === 'playing' || byId('title').textContent.includes(String(year));
    primary.hidden = drawn || (daily && mode === 'playing');
    byId('hint').textContent = ready && !greeting ? tapFortune : '';
    byId('action').textContent = ready ? local('Draw your fortune', 'おみくじを引く') : local('See my fortune', '結果を見る');
    if (mode === 'playing' && inApp && !daily && fortune) {
      byId('action').textContent = local(...fortunes[fortune]) + ' · ' + local('See result', '結果を見る');
    }
    feedback.hidden = copyLink.hidden = true;
  }

  if (canSelectTheme) {
    for (const [key, item] of Object.entries(themes)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.theme = key;
      button.textContent = key === 'moon' ? moonCopy[language][0] : local(...item.label);
      button.onclick = () => {
        theme = key;
        if (mode === 'drawn') draw();
        else showMode('ready');
      };
      byId('themes').append(button);
    }
  }

  function stopAnimation() {
    clearTimeout(animationTimer);
    if (inTikTok) {
      poster.onload = poster.onerror = null;
      return;
    }
    video.classList.remove('is-playing');
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  function finishDrawing() {
    if (mode !== 'playing') return;
    stopAnimation();
    showMode('drawn');
  }

  function draw() {
    if (!fortune) {
      year = fortuneYear();
      const result = inApp ? makeAnnualFortune() : browserAnnualFortune(year);
      fortune = result.fortune;
      ticket = result.ticket;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (!inApp && navigator.connection?.saveData)) {
      showMode('drawn');
      return;
    }
    showMode('playing');
    if (inTikTok) {
      // TikTok can take over even a playsinline video. Keep the same 97 frames
      // at 24 fps inside the card, with a deadline if the image never loads.
      animationTimer = setTimeout(finishDrawing, 5000);
      poster.onload = () => {
        clearTimeout(animationTimer);
        animationTimer = setTimeout(finishDrawing, 4042);
      };
      poster.onerror = finishDrawing;
      poster.src = '../new-year-share/' + theme + '-inline.webp';
      return;
    }
    video.src = theme + '.mp4';
    animationTimer = setTimeout(finishDrawing, 12000);
    video.play().catch(finishDrawing);
  }

  function message() {
    const from = nickname(name.value);
    try {
      if (from) localStorage.setItem('dramap.newYear2027.sender', from);
      else localStorage.removeItem('dramap.newYear2027.sender');
    } catch {}
    const destination = localPreview ? location.href : publicPage;
    const locale = outgoingLanguage();
    const standardWish = newYearGreetings[locale][1];
    const url = new URL('../new-year-share/' + locale.toLowerCase() + '/', destination);
    const wish = cleanWish(wishInput.value) || standardWish;
    // A gift carries the presentation and sender, while the recipient draws their own result.
    const data = new URLSearchParams({ theme, gift: '1' });
    if (from) data.set('from', from);
    if (wish !== standardWish) data.set('wish', wish);
    if (shareLanguage.value) data.set('share-lang', locale);
    url.search = '?v=6';
    url.hash = data.toString();
    const salutation = newYearGreetings[locale][0];
    const greeting = [
      `🎊 ${newYearGreetingHeading(locale, from)} ♪`,
      locale === 'ja' ? salutation.replace(/！$/, '😊') : salutation + ' 😊',
      tapSheepPrompt[locale],
      locale !== 'en' && tapSheepPrompt.en,
    ].filter(Boolean).join('\n');
    return { url: url.href, greeting, text: greeting + '\n' + url.href };
  }

  function copyFortuneResult() {
    const { summary, paragraphs, topics } = displayedReading;
    const details = topics.map(({ title, stars, message }) =>
      [title + '  ' + '★'.repeat(stars) + '☆'.repeat(5 - stars), message].join('\n'));
    const text = [annualTitle(year), local(...fortunes[fortune]), summary,
      detailsLabel, ...paragraphs, ...details].join('\n\n');
    return copy(text, fortuneResultCopied[language]);
  }

  async function writeClipboard(text, field, trigger) {
    field.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Some in-app browsers only allow selection or a manual long-press copy.
      field.value = text;
      field.hidden = false;
      field.focus();
      field.select();
      try {
        if (!document.execCommand('copy')) return false;
      } catch {
        return false;
      }
      field.hidden = true;
      trigger.focus({ preventScroll: true });
      return true;
    }
  }

  async function copy(text, confirmation = local('Message and link copied ♡', 'メッセージとリンクをコピーしました ♡')) {
    const copied = await writeClipboard(text, copyLink, byId('copy'));
    feedback.textContent = copied ? confirmation : local('Copy the message below.', '下のメッセージをコピーしてください。');
    feedback.hidden = false;
  }

  const shareFromTikTok = !daily && inTikTok ? setupTikTokLine() : null;

  function setupTikTokLine() {
    const lineHelp = byId('line-help');
    const lineGuide = byId('line-guide');
    const lineText = byId('line-text');
    const lineCopy = byId('line-copy');
    const [lineTitle, pasteInstructions] = lineSharingHelp[language] || lineSharingHelp.en;
    lineHelp.querySelector('summary').textContent = lineTitle;
    lineCopy.textContent = local('Copy message', '文面をコピー');
    lineHelp.hidden = false;

    function resetLineHelp() {
      lineHelp.open = false;
      lineGuide.textContent = pasteInstructions;
      lineText.hidden = true;
      lineText.value = '';
    }
    resetLineHelp();
    byId('send').addEventListener('input', resetLineHelp);
    shareLanguage.addEventListener('change', resetLineHelp);
    lineCopy.onclick = async () => {
      // The result screen's regular copy button copies the fortune, not the gift.
      return prepareGift(copyForLine);
    };

    async function copyForLine({ text }) {
      const copied = await writeClipboard(text, lineText, lineCopy);
      lineGuide.textContent = copied
        ? local('Message and link copied ♡', 'メッセージとリンクをコピーしました ♡') + ' ' + pasteInstructions
        : local('Copy the message below.', '下のメッセージをコピーしてください。') + ' ' + pasteInstructions;
      lineHelp.scrollIntoView({ block: 'nearest' });
    }

    return async function shareFromTikTok(text) {
      // Keep a way back to the full message even if the WebView silently ignores share().
      resetLineHelp();
      lineHelp.open = true;
      if (navigator.share) {
        try {
          // One text item keeps the greeting and complete gift fragment together in LINE.
          await navigator.share({ text });
          return;
        } catch {
          // Cancellation and blocked sharing both leave copying as an explicit choice.
        }
      }
      lineCopy.focus({ preventScroll: true });
      lineHelp.scrollIntoView({ block: 'nearest' });
    };
  }

  // Shorten only on an explicit share action. Do not save drafts while typing.
  const giftStatus = byId('gift-status');
  const giftAction = byId('gift-action');
  const giftLabels = {
    ja: ['短いリンクを作成中…', '準備できました。もう一度タップしてください。', '短縮できませんでした。', '元の長いリンクを使う', '短いリンクは7日間有効です。'],
    en: ['Making a short link…', 'Ready. Tap again to continue.', 'Could not shorten the link.', 'Use the original long link', 'Short links are valid for 7 days.'],
    ko: ['링크를 줄이는 중…', '준비됐어요. 한 번 더 눌러 주세요.', '링크를 줄이지 못했어요.', '원래의 긴 링크 사용', '짧은 링크는 7일간 유효해요.'],
    zh: ['正在生成短链接…', '已准备好，请再点一次。', '无法生成短链接。', '使用原长链接', '短链接有效期为7天。'],
    'zh-Hant': ['正在產生短連結…', '準備好了，請再點一次。', '無法產生短連結。', '使用原本的長連結', '短連結有效期為7天。'],
    id: ['Menyiapkan tautan pendek…', 'Siap. Ketuk lagi.', 'Gagal mempersingkat tautan.', 'Gunakan tautan panjang asli', 'Tautan pendek berlaku 7 hari.'],
    es: ['Acortando el enlace…', 'Listo. Vuelve a tocar.', 'No se pudo acortar el enlace.', 'Usar el enlace largo original', 'El enlace corto dura 7 días.'],
    fr: ['Création du lien court…', 'Le lien est prêt. Appuie à nouveau.', 'Impossible de raccourcir le lien.', 'Utiliser le lien long d’origine', 'Le lien court est valable 7 jours.'],
    it: ['Creazione del link breve…', 'Pronto. Tocca di nuovo.', 'Impossibile accorciare il link.', 'Usa il link lungo originale', 'Il link breve è valido per 7 giorni.'],
    pt: ['Encurtando o link…', 'Pronto. Toque de novo.', 'Não foi possível encurtar o link.', 'Usar o link longo original', 'O link curto vale por 7 dias.'],
    vi: ['Đang tạo liên kết ngắn…', 'Đã sẵn sàng. Chạm lần nữa.', 'Không thể rút gọn liên kết.', 'Dùng liên kết dài ban đầu', 'Liên kết ngắn có hiệu lực 7 ngày.'],
    th: ['กำลังสร้างลิงก์สั้น…', 'พร้อมแล้ว แตะอีกครั้ง', 'ย่อลิงก์ไม่ได้', 'ใช้ลิงก์เดิมแบบยาว', 'ลิงก์สั้นใช้ได้ 7 วัน'],
    de: ['Link wird gekürzt…', 'Bereit. Tippe noch einmal.', 'Link konnte nicht gekürzt werden.', 'Langen Originallink verwenden', 'Der Kurzlink gilt 7 Tage.'],
  };
  const [creatingLink, linkReady, linkFailed, useOriginal, linkLifetime] = giftLabels[language] || giftLabels.en;
  const sendForm = byId('send');
  let cachedGift;
  let preparing;
  function resetGiftStatus() {
    preparing = null;
    giftStatus.hidden = giftAction.hidden = true;
    giftAction.onclick = null;
  }
  sendForm.addEventListener('input', resetGiftStatus);
  shareLanguage.addEventListener('change', resetGiftStatus);

  async function prepareGift(deliver) {
    const gift = message();
    if (inApp || !/#.*(?:&from=|&wish=)/.test(gift.url)) return deliver(gift);
    if (preparing) return;
    const shortMessage = url => ({ url, greeting: gift.greeting, text: gift.greeting + '\n' + url });
    if (cachedGift?.source === gift.url && cachedGift.expiresAt > Date.now() + 60000) {
      return deliver(shortMessage(cachedGift.url));
    }

    preparing = gift;
    giftAction.hidden = true;
    giftStatus.textContent = creatingLink;
    giftStatus.hidden = false;
    const stillCurrent = () => !sendForm.hidden && message().url === gift.url;
    function continueWith(label, item) {
      giftAction.textContent = label;
      giftAction.hidden = false;
      giftAction.onclick = () => {
        resetGiftStatus();
        if (stillCurrent()) deliver(item);
      };
      giftAction.scrollIntoView({ block: 'nearest' });
    }

    let result;
    try {
      result = await giftLinks.shorten(gift.url);
    } catch {
      if (preparing !== gift) return;
      resetGiftStatus();
      if (!stillCurrent()) return;
      giftStatus.textContent = linkFailed;
      giftStatus.hidden = false;
      continueWith(useOriginal, gift);
      return;
    }
    if (preparing !== gift) return;
    resetGiftStatus();
    if (!stillCurrent()) return;
    cachedGift = { source: gift.url, ...result };
    const ready = shortMessage(result.url);
    // Sharing and switching apps can require a new user gesture after a network wait.
    if (navigator.userActivation?.isActive !== true || document.hidden) {
      giftStatus.textContent = linkReady + ' ' + linkLifetime;
      giftStatus.hidden = false;
      continueWith(sendGreeting, ready);
      return;
    }
    return deliver(ready);
  }

  function share(channel, copyOnly = false) {
    if (mode !== 'drawn' && (archive || mode !== 'ready')) return;
    if (localPreview && !inSeason) {
      feedback.textContent = local('Use the HTTPS test link to share before January 1.', '開催前に送るには、スマホ確認用のHTTPSリンクから開いてください。');
      feedback.hidden = false;
      return;
    }
    return prepareGift(item => deliverGift(channel, copyOnly, item));
  }

  async function deliverGift(channel, copyOnly, { url, greeting, text }) {
    if (copyOnly) return copy(text);
    if (inApp) {
      location.href = 'dramap-new-year://' + channel +
        '?url=' + encodeURIComponent(url) + '&greeting=' + encodeURIComponent(greeting);
      return;
    }
    if (channel === 'whatsapp') {
      location.href = 'https://wa.me/?text=' + encodeURIComponent(text);
      return;
    }
    if (channel === 'line') {
      if (shareFromTikTok) return shareFromTikTok(text);
      location.href = 'https://line.me/R/share?text=' + encodeURIComponent(text);
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ text: greeting, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    await copy(text);
  }

  primary.onclick = () => {
    if (daily) return;
    if (mode === 'ready') draw();
    else if (mode === 'playing') finishDrawing();
  };
  byId('send').onsubmit = event => {
    event.preventDefault();
    share('line');
  };
  whatsapp.onclick = () => share('whatsapp');
  shareX.onclick = () => {
    const url = new URL(publicPage);
    url.hash = new URLSearchParams({ result: '1', theme, fortune, ticket, year }).toString();
    const greeting = postTemplate.replace('{year}', year).replace('{rank}', local(...fortunes[fortune]));
    if (inApp) {
      location.href = 'dramap-new-year://x?url=' + encodeURIComponent(url.href) +
        '&greeting=' + encodeURIComponent(greeting);
    } else {
      const intent = new URL('https://twitter.com/intent/tweet');
      intent.search = new URLSearchParams({ text: greeting, url: url.href });
      location.href = intent.href;
    }
  };
  byId('secondary').onclick = () => share('share');
  byId('copy').onclick = () => {
    if (mode === 'drawn') return copyFortuneResult();
    return share('share', true);
  };
  video.addEventListener('playing', () => {
    if (mode === 'playing') video.classList.add('is-playing');
    clearTimeout(animationTimer);
  });
  video.addEventListener('ended', finishDrawing);
  video.addEventListener('error', finishDrawing);

  function readCard(parameters = location.hash.slice(1)) {
    if (mode === 'playing') {
      mode = 'ready';
      stopAnimation();
    }
    const data = cardParameters(parameters);
    const requestedTheme = data.get('theme');
    const requestedFortune = data.get('fortune');
    const requestedYear = data.get('year') ?? String(fortuneYear());
    const valid = Object.hasOwn(themes, requestedTheme) && Object.hasOwn(fortunes, requestedFortune)
      && /^\d{4}$/.test(requestedYear) && Number(requestedYear) >= 2026 && Number(requestedYear) <= fortuneYear();
    year = valid ? Number(requestedYear) : fortuneYear();
    const gift = !inApp && data.get('gift') === '1' && Object.hasOwn(themes, requestedTheme);
    shared = valid && !inApp;
    publicResult = shared && data.get('result') === '1';
    theme = valid || gift ? requestedTheme : defaultTheme;
    fortune = valid ? requestedFortune : null;
    const number = data.get('ticket') ?? '';
    ticket = valid && /^\d{1,10}$/.test(number) && Number(number) <= 0xffffffff ? Number(number) : 0;
    reading.open = false;
    sender = valid || gift ? nickname(data.get('from')) : '';
    receivedWish = gift ? cleanWish(data.get('wish')) : '';
    previousRecipient = valid && !data.has('from') ? nickname(data.get('to')) : '';
    if (publicResult || (valid && archive)) {
      showMode('drawn');
      reading.open = archive;
    } else if (valid && inApp) draw();
    else showMode('ready');
  }
  if (daily) {
    const result = dailyFortune(new Date());
    ticket = result.ticket;
    fortune = result.fortune;
    sender = previousRecipient = '';
    reading.open = true;
    draw();
    return;
  }
  if (!archive) {
    watchFortuneCalendar(time => {
      const currentYear = fortuneYear(time);
      if (currentYear === screenYear) return;
      screenYear = currentYear;
      // A gift keeps its original year. A personal draw switches to the new year.
      if (!shared && year !== currentYear) {
        gold.textContent = '';
        readCard();
      }
    });
  }
  if (inApp) window.draMapResumeFortune = readCard;
  window.addEventListener('hashchange', () => readCard());
  readCard();
}
