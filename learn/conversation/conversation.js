(() => {
  const levels = ['foundation', 'n5', 'n4', 'n3', 'n2', 'n1'];
  const text = {
    en: ['Japanese Conversation', 'Drag a phrase to a blank. Drag a placed phrase to move it and shift nearby phrases. Each level has 200 cards.',
      'Foundation', 'Study language', 'Choose a level', 'Loading lesson…', 'Could not load this level. Reload to try again.'],
    'ko-KR': ['일본어 응답 연습', '어구를 답칸 가까이에 놓으세요. 배치한 어구를 끌면 주변 어구가 밀려납니다. 각 레벨은 200문항입니다.',
      '기초', '학습 언어', '레벨 선택', '학습을 불러오는 중…', '단원을 불러오지 못했어요. 다시 불러와 주세요.'],
    'zh-CN': ['日语对话练习', '将词语拖到答题框附近。移动已放置的词语时，旁边的词语会顺次移动。每个级别有200道题。',
      '基础', '学习语言', '选择级别', '正在加载课程…', '无法加载本单元，请刷新后重试。'],
    'id-ID': ['Latihan Percakapan Jepang', 'Seret frasa ke dekat kotak jawaban. Saat dipindahkan, frasa lain akan bergeser. Tiap tingkat berisi 200 soal.',
      'Dasar', 'Bahasa belajar', 'Pilih tingkat', 'Memuat pelajaran…', 'Unit tidak dapat dimuat. Muat ulang untuk mencoba lagi.']
  };
  const url = new URL(location.href);
  let preferred;
  try { preferred = localStorage.getItem('dramap.studyLanguage'); } catch {}
  const incoming = url.searchParams.get('studyLanguage');
  const language = Object.hasOwn(text, incoming) ? incoming : Object.hasOwn(text, preferred) ? preferred : 'en';
  const [title, intro, foundation, languageLabel, choose, loading, error] = text[language];
  const level = url.searchParams.get('level');
  const valid = levels.includes(level);
  url.searchParams.delete('unit');
  document.documentElement.lang = language;
  document.title = title + ' | Japanese Training Lab';
  document.querySelector('#title').textContent = valid ? title + ' · ' + (level === 'foundation' ? foundation : level.toUpperCase()) : title;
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
      const link = document.createElement('a');
      link.className = 'lesson-units';
      link.href = '?level=' + key + '&studyLanguage=' + language;
      link.textContent = key === 'foundation' ? foundation : key.toUpperCase();
      units.append(link);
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
  // Use the same element for automatic questions, graded replies and replays.
  // Browsers that require a gesture resume only the currently requested line.
  const player = new Audio();
  player.preload = 'none';
  const resume = document.createElement('button');
  resume.hidden = true;
  resume.textContent = {en:'♪ Tap to start audio', 'ko-KR':'♪ 눌러서 듣기',
    'zh-CN':'♪ 点击播放语音', 'id-ID':'♪ Ketuk untuk memutar audio'}[language];
  status.after(resume);
  let unity;
  let savedProgress;
  const startCopy = {
    en: ['Choose where to start', 'Start from the beginning', 'Resume from {p}%', 'Start at', 'Start'],
    'ko-KR': ['시작 위치를 선택하세요', '처음부터', '{p}%부터 계속', '시작 지점', '시작'],
    'zh-CN': ['选择开始位置', '从头开始', '从 {p}% 继续', '起始进度', '开始'],
    'id-ID': ['Pilih titik mulai', 'Mulai dari awal', 'Lanjutkan dari {p}%', 'Mulai dari', 'Mulai']
  }[language];
  const gate = document.createElement('section');
  gate.className = 'conversation-start';
  gate.hidden = true;
  canvas.before(gate);
  canvas.classList.add('awaiting-start');

  function showStartOptions() {
    if (!unity || !savedProgress) return;
    const [answered, total] = savedProgress;
    const heading = document.createElement('h2');
    heading.textContent = startCopy[0];
    gate.replaceChildren(heading);
    if (answered > 0) {
      const percentage = Math.floor(100 * answered / total);
      addStartButton(gate, startCopy[2].replace('{p}', percentage), 'resume');
    }
    addStartButton(gate, startCopy[1], '0');
    const row = document.createElement('div');
    const label = document.createElement('label');
    const percent = document.createElement('input');
    percent.type = 'number';
    percent.inputMode = 'numeric';
    percent.min = 0;
    percent.max = 99;
    percent.step = 1;
    percent.required = true;
    percent.value = 25;
    percent.id = 'conversation-start-percent';
    label.htmlFor = percent.id;
    label.textContent = startCopy[3] + ' (%)';
    row.append(label, percent);
    addStartButton(row, startCopy[4], () => percent.reportValidity() ? percent.value : null);
    gate.append(row);
    status.textContent = '';
    gate.hidden = false;
  }

  function addStartButton(parent, label, position) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      const start = typeof position === 'function' ? position() : position;
      if (start == null) return;
      // Safari permits later playback on this same audio element after a
      // trusted tap. Prime it before Unity presents the first question.
      player.src = 'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
      player.play().catch(() => {});
      gate.hidden = true;
      canvas.classList.remove('awaiting-start');
      unity.SendMessage('ConversationPlayer', 'StartConversationAt', start);
    });
    parent.append(button);
  }
  let completion;
  let serial = 0;
  let pending = false;
  function stop() {
    ++serial;
    pending = false;
    resume.hidden = true;
    completion = null;
    player.onerror = player.onended = null;
    player.pause();
  }
  function playCurrent() {
    const request = ++serial;
    pending = false;
    resume.hidden = true;
    function finish() {
      if (request !== serial) return;
      const notify = completion;
      completion = null;
      notify?.();
    }
    function failed(error) {
      if (request !== serial) return;
      pending = true;
      resume.hidden = false;
      if (error?.name !== 'NotAllowedError') finish();
    }
    player.onended = finish;
    player.onerror = failed;
    player.play().catch(error => { if (error.name !== 'AbortError') failed(error); });
  }
  window.conversationAudio = {
    ready(answered, total) {
      savedProgress = [answered, total];
      showStartOptions();
    },
    stop,
    play(key, speaker, receiver, request) {
      if (!/^[a-f0-9]{16}$/.test(key) || (speaker !== 0 && speaker !== 1)) return;
      stop();
      completion = () => unity?.SendMessage(receiver, "OnConversationAudioFinished", String(request));
      const voice = ['aivis', 'voicevox'][speaker];
      const src = new URL('audio/' + key + '-' + voice + '.mp3', location.href).href;
      if (player.src === src && !player.error) player.currentTime = 0;
      else player.src = src;
      playCurrent();
    }
  };
  function unlock(event) {
    if (!pending || !event.isTrusted) return;
    if (player.error) player.load();
    playCurrent();
  }
  window.addEventListener('click', unlock, true);
  window.addEventListener('touchend', unlock, {capture:true, passive:true});
  window.addEventListener('pagehide', stop);

  const build = 'Build/webgl';
  const version = '?v=dialogue-start-7';
  const script = document.createElement('script');
  script.src = build + '.loader.js' + version;
  script.onerror = () => { status.textContent = error; };
  script.onload = async () => {
    try {
      unity = await createUnityInstance(canvas, {
        dataUrl: build + '.data' + version, frameworkUrl: build + '.framework.js' + version,
        codeUrl: build + '.wasm' + version, streamingAssetsUrl: 'StreamingAssets',
        companyName: 'DefaultCompany', productName: 'Learn Japanese', productVersion: '1.0'
      }, fraction => { status.textContent = loading + ' ' + Math.round(fraction * 100) + '%'; });
      showStartOptions();
      if (!savedProgress) setTimeout(() => {
        if (savedProgress) return;
        status.textContent = error;
        canvas.classList.remove('awaiting-start');
      }, 22000);
    } catch (reason) {
      console.error(reason);
      status.textContent = error;
    }
  };
  document.body.append(script);
})();
