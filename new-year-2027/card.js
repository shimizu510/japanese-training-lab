'use strict';

const themes = {
  sheep: { label: ['Sheep', 'ひつじ'], wish: ['A little magic, a lot of happiness!', '小さな魔法と、たくさんの幸せをあなたに。'], wash: '#f8dfe8', accent: '#a13c68' },
  sakura: { label: ['Sakura', 'さくら'], wish: ['May your 2027 bloom with love and happiness.', '2027年が愛と幸せで花開きますように。'], wash: '#f9d9e6', accent: '#a43763' },
};
const fortunes = {
  great: ['大吉 · Great luck', '大吉'],
  good: ['吉 · Good luck', '吉'],
  middle: ['中吉 · Moderate luck', '中吉'],
  little: ['小吉 · A little luck', '小吉'],
  future: ['末吉 · Luck ahead', '末吉'],
};
const options = new URLSearchParams(location.search);
const deviceLanguages = [
  ...(location.protocol === 'file:' && options.has('language') ? [options.get('language')] : []),
  ...(navigator.languages?.length ? navigator.languages : [navigator.language]),
];
const language = fortuneDeviceLanguage(deviceLanguages);
const extraFortuneInterface = {
  vi: vietnameseFortuneInterface,
  th: thaiFortuneInterface,
  de: germanFortuneInterface,
  'zh-Hant': traditionalChineseFortuneInterface,
};
const local = (en, ja) => {
  if (language === 'ja') return ja;
  const asian = fortuneInterface[en]?.[['ko', 'zh', 'id'].indexOf(language)];
  const european = europeanFortuneInterface[en]?.[['es', 'fr', 'it', 'pt'].indexOf(language)];
  return asian ?? european ?? extraFortuneInterface[language]?.[en] ?? en;
};
const byId = id => document.getElementById(id);
const publicPage = 'https://shimizu510.github.io/japanese-training-lab/new-year-2027/';
const bundledCard = location.protocol === 'file:';
const localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const opening = new Date(2027, 0, 1);
const closing = new Date(2027, 0, 6);
const now = new Date();
const inSeason = now >= opening && now < closing;

const inApp = bundledCard && (window.draMapNewYearCard === true ||
  new URLSearchParams(location.search).get('app') === '1');
const daily = inApp && options.has('daily');
const archive = inApp && (options.has('archive') || daily);
const canSelectTheme = !archive && (inApp || (localPreview && !new URLSearchParams(location.search).has('web')));
document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
byId('fortune-nav').setAttribute('aria-label', local('TikTok and DraMap', 'TikTokとDraMap'));
byId('themes').setAttribute('aria-label', local('Choose an animation', '動画を選ぶ'));
document.title = daily ? local("Today's fortune", '本日の運勢') : local('2027 New Year Fortune', '2027年のおみくじ');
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
  appAction.textContent = offer.send;
  if (language === 'ja') {
    const parts = offer.send.split('アニメーション');
    const label = document.createElement('span');
    label.append(parts[0], document.createElement('wbr'), 'アニメーション' + parts[1]);
    appAction.replaceChildren(label);
  }
  byId('benefits').replaceChildren(...[offer.details, offer.save, offer.daily].map(text => {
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
  const update = (theme, fortune, ticket) => {
    const query = fortune ? '?' + new URLSearchParams({theme, fortune, ticket}) : '';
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
// Recheck the event when a tab stays open overnight or returns from the back/forward cache.
if (!inApp && !localPreview) {
  let boundaryTimer;
  function checkSeason() {
    clearTimeout(boundaryTimer);
    const current = new Date();
    if ((current >= opening && current < closing) !== inSeason) {
      location.reload();
      return;
    }
    if (current < closing) {
      const next = current < opening ? opening : closing;
      boundaryTimer = setTimeout(checkSeason, Math.min(next - current + 100, 2147483647));
    }
  }
  window.addEventListener('pageshow', checkSeason);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkSeason();
  });
  checkSeason();
}
const testKey = new URLSearchParams(location.hash.slice(1)).get('p');
const assets = {};
if (testKey && /^[A-Za-z0-9_-]{22}$/.test(testKey) && now < closing) {
  openTestCard().catch(() => {
    byId('closed-title').textContent = local('Please reopen the full link', 'リンクをもう一度開いてください');
    byId('closed-message').textContent = local('Copy the complete message link and try again.', '届いたURLの最後までコピーして、もう一度開いてください。');
    byId('closed').hidden = false;
    byId('card').hidden = true;
  });
} else {
  byId('closed-title').textContent = local('2027 New Year Fortune', '2027年のおみくじ');
  byId('closed-message').textContent = now < closing
    ? local('Open January 1–5, 2027.', '2027年1月1日〜5日に公開します。')
    : local('The New Year event has ended.', 'お正月のおみくじは終了しました。');
  byId('closed').hidden = false;
}

async function openTestCard() {
  const decode = text => Uint8Array.from(atob(text), ch => ch.charCodeAt(0));
  const key = await crypto.subtle.importKey('raw', decode(testKey.replaceAll('-', '+').replaceAll('_', '/') + '=='), 'AES-GCM', false, ['decrypt']);
  const response = await fetch('rehearsal.bin');
  if (!response.ok) throw new Error('Preview unavailable');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const unlocked = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
  for (const [file, data] of Object.entries(JSON.parse(new TextDecoder().decode(unlocked)))) {
    const type = file.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg';
    assets[file] = URL.createObjectURL(new Blob([decode(data)], {type}));
  }
  byId('card').hidden = false;
  startCard();
}

function startCard() {
  const video = byId('animation');
  const primary = byId('primary');
  const name = byId('name');
  const copyLink = byId('copy-link');
  const feedback = byId('feedback');
  const defaultTheme = Object.keys(themes)[0];
  let theme = defaultTheme;
  let fortune;
  let ticket = 0;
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
  if (inApp) window.draMapFortuneSaved = () => {
    confirmedParameters = savedParameters;
    showProfileDirections();
  };
  let mode;
  let animationTimer;
  let sender;
  let previousRecipient;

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
  byId('reading-label').textContent = inApp
    ? local('See all 14 fortunes', 'すべての運勢を見る')
    : offer.expand;

  function renderReading() {
    const { summary, topics } = translatedFortuneReading(fortune, fortuneReading(fortune, ticket), language);
    byId('overall').textContent = summary;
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

  byId('name-label').textContent = local('Send it in your name ♡', 'あなたの名前で贈りましょう ♡');
  name.placeholder = local('Your name (optional)', 'あなたの名前（任意）');
  byId('line').textContent = local('Send via LINE', 'LINEで送る');
  byId('secondary').textContent = local('Other apps', 'ほかのアプリで送る');
  byId('copy').textContent = local('Copy message', '文面をコピー');
  byId('copy-link').setAttribute('aria-label', local('Share message', '共有するメッセージ'));

  function showMode(next) {
    mode = next;
    const design = themes[theme];
    const drawn = mode === 'drawn';
    const ready = mode === 'ready';
    byId('card').dataset.mode = next;
    byId('card').classList.toggle('has-result', drawn);
    document.documentElement.style.setProperty('--wash', design.wash);
    document.documentElement.style.setProperty('--accent', design.accent);
    const image = theme + (drawn ? '-result.jpg' : '.jpg');
    byId('poster').src = assets[image] || image;
    byId('poster').alt = local(...design.label);
    byId('themes').hidden = !canSelectTheme || (!ready && !(drawn && inApp));
    for (const button of byId('themes').children) {
      button.setAttribute('aria-pressed', String(button.dataset.theme === theme));
    }
    byId('app-offer').hidden = inApp || !drawn;
    byId('more-designs').hidden = inApp || !drawn;
    updateAppLinks?.(theme, fortune, ticket);
    reading.hidden = !drawn;
    if (drawn) renderReading();
    if (inApp) {
      byId('themes').setAttribute('aria-label', drawn
        ? local('Replay with the same fortune', '同じ運勢で別の動画を見る')
        : local('Choose an animation', '動画を選ぶ'));
    }
    video.hidden = mode !== 'playing';
    byId('result').hidden = !drawn;
    dailyNotice.hidden = !drawn || !inApp || daily;
    byId('send').hidden = !drawn || archive;
    saved.hidden = true;
    if (drawn && archive && !daily) showProfileDirections();
    if (drawn && inApp && !archive) {
      const parameters = new URLSearchParams({theme, fortune, ticket}).toString();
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
    byId('sender').textContent = sender ? local('From {name}', '{name} さんから').replace('{name}', () => sender) : '';
    byId('sender').classList.toggle('long-name', sender.length > 11);
    byId('title').textContent = daily ? local("Today's fortune", '本日の運勢') : archive
      ? local('2027 New Year Fortune', '2027年のおみくじ') : drawn
      ? local('Happy New Year!', 'あけましておめでとう！')
      : sender ? local('A New Year surprise', '新年の贈りものです')
      : local('A New Year surprise for you', '新年のサプライズが届きました');
    byId('recipient').hidden = !previousRecipient;
    byId('recipient').textContent = local('For {name}', '{name} さんへ').replace('{name}', () => previousRecipient);
    byId('fortune').textContent = drawn ? local(...fortunes[fortune]) : '';
    byId('wish').textContent = local(...design.wish);
    primary.hidden = drawn;
    byId('hint').textContent = ready ? local('Tap the red envelope', '赤いお年玉袋をタップ') : '';
    byId('action').textContent = ready ? local('Draw your fortune', 'おみくじを引く') : local('See my fortune', '結果を見る');
    if (mode === 'playing' && inApp && fortune) {
      byId('action').textContent = local(...fortunes[fortune]) + ' · ' + local('See result', '結果を見る');
    }
    feedback.hidden = copyLink.hidden = true;
  }

  if (canSelectTheme) {
    for (const [key, item] of Object.entries(themes)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.theme = key;
      button.textContent = local(...item.label);
      button.onclick = () => {
        theme = key;
        if (mode === 'drawn') draw();
        else showMode('ready');
      };
      byId('themes').append(button);
    }
  }

  function finishDrawing() {
    if (mode !== 'playing') return;
    clearTimeout(animationTimer);
    video.classList.remove('is-playing');
    video.pause();
    video.removeAttribute('src');
    video.load();
    showMode('drawn');
  }

  function draw() {
    if (!fortune) {
      const result = inApp ? makeAnnualFortune() : browserAnnualFortune();
      fortune = result.fortune;
      ticket = result.ticket;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || (!inApp && navigator.connection?.saveData)) {
      showMode('drawn');
      return;
    }
    showMode('playing');
    video.src = assets[theme + '.mp4'] || theme + '.mp4';
    animationTimer = setTimeout(finishDrawing, 6000);
    video.play().catch(finishDrawing);
  }

  function message() {
    const from = nickname(name.value);
    try {
      if (from) localStorage.setItem('dramap.newYear2027.sender', from);
      else localStorage.removeItem('dramap.newYear2027.sender');
    } catch {}
    const url = new URL('../new-year-share/' + language.toLowerCase() + '/', publicPage);
    const data = new URLSearchParams({ theme, fortune, ticket });
    if (assets[theme + '.mp4']) data.set('p', testKey);
    if (from) data.set('from', from);
    url.hash = data.toString();
    const greeting = (from
      ? local('A New Year surprise from {name} 🎍', '{name}からの新年のサプライズです🎍').replace('{name}', () => from)
      : local('A little New Year surprise 🎍', '新年のサプライズです🎍')) + '\n' +
      local('Open the link and tap the red envelope 👇', '下の画像かリンクを開いて、赤いお年玉袋をタップしてね👇');
    return { url: url.href, greeting, text: greeting + '\n' + url.href };
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = local('Message and link copied ♡', 'メッセージとリンクをコピーしました ♡');
    } catch {
      copyLink.value = text;
      copyLink.hidden = false;
      copyLink.focus();
      copyLink.select();
      feedback.textContent = local('Copy the message below.', '下のメッセージをコピーしてください。');
    }
    feedback.hidden = false;
  }

  async function share(line, copyOnly = false) {
    if (mode !== 'drawn') return;
    const { url, greeting, text } = message();
    if (localPreview && !inSeason) {
      feedback.textContent = local('Use the HTTPS test link to share before January 1.', '開催前に送るには、スマホ確認用のHTTPSリンクから開いてください。');
      feedback.hidden = false;
      return;
    }
    if (copyOnly) return copy(text);
    if (inApp) {
      location.href = 'dramap-new-year://' + (line ? 'line' : 'share') +
        '?url=' + encodeURIComponent(url) + '&greeting=' + encodeURIComponent(greeting);
      return;
    }
    if (line) {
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
    if (mode === 'ready') draw();
    else if (mode === 'playing') finishDrawing();
  };
  byId('send').onsubmit = event => {
    event.preventDefault();
    share(true);
  };
  byId('secondary').onclick = () => share(false);
  byId('copy').onclick = () => share(false, true);
  video.addEventListener('playing', () => {
    if (mode === 'playing') video.classList.add('is-playing');
  });
  video.addEventListener('ended', finishDrawing);
  video.addEventListener('error', finishDrawing);

  function readCard(parameters = location.hash.slice(1)) {
    if (mode === 'playing') finishDrawing();
    const data = new URLSearchParams(parameters);
    const requestedTheme = data.get('theme');
    const requestedFortune = data.get('fortune');
    const valid = Object.hasOwn(themes, requestedTheme) && Object.hasOwn(fortunes, requestedFortune);
    theme = valid ? requestedTheme : defaultTheme;
    fortune = valid ? requestedFortune : null;
    const number = data.get('ticket') ?? '';
    ticket = valid && /^\d{1,10}$/.test(number) && Number(number) <= 0xffffffff ? Number(number) : 0;
    reading.open = false;
    sender = valid ? nickname(data.get('from')) : '';
    previousRecipient = valid && !data.has('from') ? nickname(data.get('to')) : '';
    if (valid && archive) {
      showMode('drawn');
      reading.open = true;
    } else if (valid && inApp) draw();
    else showMode('ready');
  }
  if (daily) {
    let midnight;
    const updateDaily = () => {
      clearTimeout(midnight);
      const now = new Date();
      const nextDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      midnight = setTimeout(updateDaily, nextDate - now + 50);
      const result = dailyFortune(now);
      if (ticket === result.ticket && fortune === result.fortune) return;
      ticket = result.ticket;
      fortune = result.fortune;
      sender = previousRecipient = '';
      showMode('drawn');
      reading.open = true;
    };
    updateDaily();
    window.addEventListener('pageshow', updateDaily);
    document.addEventListener('visibilitychange', updateDaily);
    return;
  }
  if (inApp) window.draMapResumeFortune = readCard;
  window.addEventListener('hashchange', () => readCard());
  readCard();
}
