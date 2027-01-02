(() => {
  const levels = ['foundation', 'n5', 'n4', 'n3', 'n2', 'n1'];
  const text = {
    en: ['Japanese Conversation', 'Build a reply by choosing Japanese words and phrases. Each level has 200 cards in 5 units.',
      'Foundation', 'Unit', 'Study language', 'Choose a level and unit', 'Loading lesson…', 'Could not load this unit. Reload to try again.'],
    'ko-KR': ['일본어 응답 연습', '일본어 단어와 구절을 골라 응답을 만드세요. 각 레벨은 5단원, 200문항입니다.',
      '기초', '단원', '학습 언어', '레벨과 단원 선택', '학습을 불러오는 중…', '단원을 불러오지 못했어요. 다시 불러와 주세요.'],
    'zh-CN': ['日语对话练习', '选取日语词语和短语，拼出你的回答。每个级别有5个单元，共200道题。',
      '基础', '单元', '学习语言', '选择级别和单元', '正在加载课程…', '无法加载本单元，请刷新后重试。'],
    'id-ID': ['Latihan Percakapan Jepang', 'Susun jawaban dari kata dan frasa bahasa Jepang. Tiap tingkat berisi 200 soal dalam 5 unit.',
      'Dasar', 'Unit', 'Bahasa belajar', 'Pilih tingkat dan unit', 'Memuat pelajaran…', 'Unit tidak dapat dimuat. Muat ulang untuk mencoba lagi.']
  };
  const url = new URL(location.href);
  let preferred;
  try { preferred = localStorage.getItem('dramap.studyLanguage'); } catch {}
  const incoming = url.searchParams.get('studyLanguage');
  const language = Object.hasOwn(text, incoming) ? incoming : Object.hasOwn(text, preferred) ? preferred : 'en';
  const [title, intro, foundation, unitLabel, languageLabel, choose, loading, error] = text[language];
  const level = url.searchParams.get('level');
  const unit = Number(url.searchParams.get('unit'));
  const valid = levels.includes(level) && Number.isInteger(unit) && unit >= 1 && unit <= 5;
  document.documentElement.lang = language;
  document.title = title + ' | Japanese Training Lab';
  document.querySelector('#title').textContent = valid ? title + ' · ' + (level === 'foundation' ? foundation : level.toUpperCase()) + ' ' + unit : title;
  document.querySelector('#intro').textContent = valid ? '' : intro;
  const picker = document.querySelector('#language');
  picker.value = language;
  picker.setAttribute('aria-label', languageLabel);
  picker.addEventListener('change', () => {
    try { localStorage.setItem('dramap.studyLanguage', picker.value); } catch {}
    url.searchParams.set('studyLanguage', picker.value);
    location.assign(url);
  });
  const back = document.querySelector('#back');
  back.href = (valid ? './' : '../../') + '?studyLanguage=' + language;
  if (valid) back.textContent = '← ' + choose;
  const units = document.querySelector('#units');
  units.setAttribute('aria-label', choose);
  if (!valid) {
    for (const key of levels) {
      const section = document.createElement('section');
      section.className = 'lesson-units';
      const heading = document.createElement('h2');
      heading.textContent = key === 'foundation' ? foundation : key.toUpperCase();
      section.append(heading);
      for (let i = 1; i <= 5; i++) {
        const link = document.createElement('a');
        link.href = '?level=' + key + '&unit=' + i + '&studyLanguage=' + language;
        link.textContent = unitLabel + ' ' + i + ' · ' + (40 * (i - 1) + 1) + '–' + (40 * i);
        section.append(link);
      }
      units.append(section);
    }
    return;
  }
  units.hidden = true;
  document.querySelector('#player').hidden = false;
  const canvas = document.querySelector('canvas');
  canvas.setAttribute('aria-label', title);
  const status = document.querySelector('#status');
  status.textContent = loading;
  url.searchParams.set('studyLanguage', language);
  url.searchParams.set('course', 'conversation');
  history.replaceState(null, '', url);
  // Keep one audio element for iOS. Only a Unity listen action supplies a URL.
  const player = new Audio();
  player.preload = "none";
  let active = false;
  let authorized = false;
  function stop() {
    active = false;
    player.pause();
    player.onerror = null;
    status.textContent = '';
  }
  window.conversationAudio = {
    stop,
    play(key, english, speaker) {
      if (!/^[a-f0-9]{16}$/.test(key) || (speaker !== 0 && speaker !== 1)) return;
      stop();
      const voice = (english ? ['heart', 'michael'] : ['aivis', 'voicevox'])[speaker];
      const src = new URL('audio/' + key + '-' + voice + '.mp3', location.href).href;
      const failed = () => {
        if (active && player.src === src) {
          stop();
          status.textContent = {en:'Tap the audio button again.', 'ko-KR':'음성 버튼을 다시 누르세요.',
            'zh-CN':'请重新点击播放。', 'id-ID':'Ketuk tombol audio lagi.'}[language];
        }
      };
      player.onerror = failed;
      active = true;
      if (player.src === src) player.currentTime = 0;
      else player.src = src;
      player.play().catch(err => { if (err.name !== 'AbortError') failed(); });
    }
  };
  player.onplaying = () => { authorized = true; };
  player.onended = () => { active = false; };
  const silence = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  window.addEventListener("click", event => {
    if (!event.isTrusted || authorized) return;
    if (active) {
      player.play().catch(() => {});
      return;
    }
    player.src = silence;
    player.play().then(() => {
      authorized = true;
      if (!active && player.src === silence) player.pause();
    }).catch(() => {});
  }, true);
  window.addEventListener("pagehide", stop);

  const build = 'Build/webgl';
  const version = '?v=conversation-trial-2';
  const script = document.createElement('script');
  script.src = build + '.loader.js' + version;
  script.onerror = () => { status.textContent = error; };
  script.onload = async () => {
    try {
      await createUnityInstance(canvas, {
        dataUrl: build + '.data' + version, frameworkUrl: build + '.framework.js' + version,
        codeUrl: build + '.wasm' + version, streamingAssetsUrl: 'StreamingAssets',
        companyName: 'DefaultCompany', productName: 'Learn Japanese', productVersion: '1.0'
      }, fraction => { status.textContent = loading + ' ' + Math.round(fraction * 100) + '%'; });
      status.textContent = '';
    } catch (reason) {
      console.error(reason);
      status.textContent = error;
    }
  };
  document.body.append(script);
})();
