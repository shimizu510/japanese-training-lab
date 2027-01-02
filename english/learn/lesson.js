import {wordTopics, wordSets, vocabularyItems} from '../grade-five-words.js?v=grade5-session-parity';
import {clips} from '../audio/clips.js?v=four-choice';
import {alphabet, gradeFive, groups, subjects, lessons} from '../material.js?v=prompt-audio-3';
import {read, save, route} from '../progress.js?v=four-choice';

const params = new URLSearchParams(location.search);
const course = params.get('course');
const letters = course === 'en_alphabet';
const unit = Number(params.get('unit')) - 1;
const mode = params.get('mode') || 'integrated';
const grouped = course === 'en_g5' && mode === 'topic';
const lexicon = course === 'en_g5' && (mode === 'lexicon' || grouped);
const spiral = lexicon || (course === 'en_g5' && mode === 'vocabulary');
const count = grouped ? wordTopics.length : lexicon ? wordSets.length : letters ? groups.length : lessons.length;
const loading = document.querySelector('#loading');
const notice = document.querySelector('#notice');
const finish = document.querySelector('#finish');

function error(message) {
  loading.hidden = false;
  loading.textContent = message;
  const retry = document.createElement('a');
  retry.href = location.href;
  retry.textContent = '再読み込み';
  loading.append(retry);
}

function setupSpeech(gradeFiveClips) {
  const status = document.querySelector('#speech-status');
  const voice = document.querySelector('#voice');
  const rate = document.querySelector('#rate');
  const synth = window.speechSynthesis;
  const volume = document.querySelector('#voice-volume');
  const player = document.querySelector('#lesson-audio');
  player.onplaying = () => { status.textContent = '教材音声を再生中'; };
  let resolvePlayback;
  let playbackId = 0;
  const savedVolume = read('voiceVolume');
  if (Number.isFinite(savedVolume)) volume.value = savedVolume;
  player.volume = Number(volume.value);
  volume.oninput = () => {
    player.volume = Number(volume.value);
    save('voiceVolume', player.volume);
  };
  let preference = read('playbackVoice') || '';
  let voices = [];
  const speed = read('speed');
  if ([...rate.options].some(option => option.value === speed)) rate.value = speed;

  function updateVoices() {
    voices = synth?.getVoices().filter(v => /^en[-_]/i.test(v.lang)) || [];
    voice.replaceChildren(new Option('男女交互（米国）', ''));
    if (voices.length) {
      const device = document.createElement('optgroup');
      device.label = '端末の読み上げ';
      for (const v of voices) device.append(new Option(v.name + ' · ' + v.lang, v.voiceURI));
      voice.append(device);
    }
    voice.value = voices.some(v => v.voiceURI === preference) ? preference : '';
  }

  function stop() {
    playbackId++;
    player.pause();
    resolvePlayback?.(false);
    resolvePlayback = null;
    status.textContent = '';
    if (synth?.speaking || synth?.pending) synth.cancel();
  }

  updateVoices();
  synth?.addEventListener('voiceschanged', updateVoices);
  document.querySelector('#speech-controls').hidden = false;
  voice.onchange = () => {
    stop();
    preference = voice.value;
    save('playbackVoice', preference);
  };
  rate.onchange = () => {
    stop();
    save('speed', rate.value);
  };
  window.addEventListener('pagehide', stop);
  window.speakEnglish = (value, speaker = 0) => {
    stop();
    const id = playbackId;
    return new Promise(resolve => {
      resolvePlayback = resolve;
      function finish(played, message = '') {
        if (id !== playbackId) return;
        resolvePlayback = null;
        status.textContent = message;
        resolve(played);
      }

      const selected = voice.value && voices.find(v => v.voiceURI === voice.value);
      if (!selected) {
        const file = Object.hasOwn(clips, value) ? clips[value] : gradeFiveClips[value];
        if (!file) {
          finish(false, 'この問題の音声が見つかりません。');
          return;
        }
        const folder = speaker === 1 ? 'michael/' : '';
        const url = new URL('../audio/' + folder + file + '-' + rate.value + '.mp3', location.href).href;
        player.onended = () => finish(true);
        player.onerror = () => finish(false, '教材音声を再生できませんでした。');
        if (player.src !== url) player.src = url;
        else player.currentTime = 0;
        player.play().catch(reason => {
          const hint = reason.name === 'NotAllowedError' ? '♪を押すと音声を聞けます。' : '教材音声を再生できませんでした。';
          finish(false, reason.name === 'AbortError' ? '' : hint);
        });
        return;
      }

      const speech = new SpeechSynthesisUtterance(value);
      speech.voice = selected;
      speech.lang = selected.lang;
      speech.rate = Number(rate.value);
      speech.volume = Number(volume.value);
      speech.onerror = event => finish(false, ['interrupted','canceled'].includes(event.error)
        ? '' : '再生できませんでした。「英語の声」で教材音声を選んでください。');
      speech.onstart = () => {
        if (id === playbackId) status.textContent = '端末の読み上げを再生中';
      };
      speech.onend = () => finish(true);
      synth.speak(speech);
    });
  };
  return stop;
}

async function start() {
  if ((!letters && course !== 'en_g5') || !Number.isInteger(unit) || unit < 0 || unit >= count ||
      (!lexicon && !Object.hasOwn(subjects, mode)) || (letters && mode !== 'integrated')) {
    loading.textContent = '教材一覧から学習する課を選んでください。';
    return;
  }
  const key = route(course, unit, mode);
  const wordSet = grouped ? wordTopics[unit] : lexicon ? wordSets[unit] : null;
  if (lexicon) {
    const back = document.querySelector('.player nav a');
    back.href = '../vocabulary/';
    back.textContent = '← 単語一覧';
  }
  const heading = lexicon ? '英検5級・語彙　' + wordSet.title : letters ? 'アルファベット ' + groups[unit][0] + ' – ' + groups[unit].at(-1) :
    `英検5級 第${unit+1}課　${lessons[unit].title}・${subjects[mode]}`;
  document.querySelector('h1').textContent = document.title = heading;
  const questions = spiral ? [] : letters ? alphabet(unit) : gradeFive(unit, mode);
  const words = lexicon ? vocabularyItems(wordSet.words, wordSet.topicWords || wordSet.words, wordSet.words === wordTopics[0].words)
    : spiral ? vocabularyItems(lessons[unit].words) : [];
  let gradeFiveClips = {};
  if (lexicon) {
    try {
      ({gradeFiveClips} = await import('../audio/grade-five-clips.js?v=grade5-session-parity'));
    } catch {
      error('語彙の音声一覧を読み込めませんでした。');
      return;
    }
  }
  const storageKey = spiral ? key + ':spiral-retries' : key;
  const saved = read(storageKey);
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  // Older one-question-per-word records cannot index the spiral.
  const records = spiral
    ? saved?.spiral === true && !saved.done && Array.isArray(saved.records) &&
      saved.records.every(value => value === null || typeof value === 'boolean') ? saved.records : []
    : Array.isArray(saved?.records) && !saved.done && (saved.seed || saved.records.length < questions.length) &&
      saved.records.every(x => typeof x === 'boolean') ? saved.records : [];
  // A resumed route must use the same spiral, review offsets and answer positions.
  const seed = records.length ? saved.seed || unit + 1 : 1 + Math.floor(Math.random() * 2147483646);
  const reviews = records.length && Array.isArray(saved.reviews) ? saved.reviews : [];
  window.englishLesson = {heading, course:course + '_' + mode + '_' + (unit + 1),
    questions, words, seed, reviews, index:records.length,
    history:records.map(value => value === null ? -1 : Number(value)),
    seenBreak: records.length ? Number(saved?.seenBreak) || 0 : 0};
  let seenBreak = window.englishLesson.seenBreak;
  let percent = records.length ? saved?.percent || 0 : 0;
  function persist(done) {
    return save(storageKey, {records, index:records.length, done, spiral, seenBreak, seed, reviews, percent});
  }

  const stopSpeech = spiral || questions.some(item => item.audio) ? setupSpeech(gradeFiveClips) : null;
  window.englishLessonAction = action => {
    const controls = document.querySelector('#speech-controls');
    if (action === 'settings') {
      if (stopSpeech) controls.hidden = !controls.hidden;
      return;
    }
    if (action.startsWith('review:')) {
      const separator = action.indexOf(':', 7);
      reviews.push({offset:Number(action.slice(7, separator)), id:action.slice(separator + 1)});
      return;
    }
    if (action === 'finished') {
      showResult();
      return;
    }
    if (action === 'stop') {
      stopSpeech?.();
      return;
    }
    stopSpeech?.();
    if (action.startsWith('break:')) {
      seenBreak = Number(action.slice(6));
      persist(false);
    }
    if (action === 'again') location.reload();
    if (action === 'close') location.assign(lexicon ? '../vocabulary/' : '../');
  };

  function action(label, href) {
    const a = document.createElement('a');
    a.className = 'button';
    a.href = href.startsWith('?') ? href + '&v=grade5-session-parity' : href;
    a.textContent = label;
    finish.append(a);
  }

  window.recordEnglishAnswer = (index, correct, finished, progress) => {
    if (index !== records.length) return;
    stopSpeech?.();
    records.push(correct < 0 ? null : Boolean(correct));
    const done = finished === undefined ? records.length === questions.length : Boolean(finished);
    percent = done ? 100 : Math.min(99, Math.max(0, Number(progress) || 0));
    const savedProgress = persist(done);
    const savedResume = save(lexicon ? 'lastGradeFiveWords' : 'last', key);
    if (!savedProgress || !savedResume) {
      notice.textContent = '進捗を保存できません。この画面で学習を続けられます。';
    }
  };

  function showResult() {
    if (finish.childElementCount) return;
    const result = document.createElement('strong');
    result.textContent = `${records.filter(value => value !== null).length}問中 ${records.filter(Boolean).length}問正解`;
    finish.append(result, document.createElement('br'));
    if (grouped) action('単語一覧へ', '../vocabulary/');
    else if (lexicon && wordSet === wordTopics[0].sets[0]) {
      action('次のセットへ', route('en_g5', 0, mode));
    } else if (unit + 1 < (lexicon ? count - 1 : count)) action(letters ? '次の文字へ' : lexicon ? '次のセットへ' : '次の課へ',route(course,unit+1,mode));
    else if (letters) action('英検5級 第1課へ',route('en_g5',0));
    else action('教材一覧へ',lexicon ? '../vocabulary/' : '../');
    action('もう一度',key);
  }

  const build = './Build/webgl';
  const version = '?v=english-pair-v1';
  const loader = document.createElement('script');
  loader.src = build + '.loader.js' + version;
  loader.onerror = () => error('学習画面を読み込めませんでした。');
  loader.onload = async () => {
    try {
      await createUnityInstance(document.querySelector('canvas'), {
        dataUrl:build+'.data'+version, frameworkUrl:build+'.framework.js'+version,
        codeUrl:build+'.wasm'+version, streamingAssetsUrl:'../../learn/hiragana/StreamingAssets',
        companyName:'DefaultCompany', productName:'Learn Japanese', productVersion:'1.0',
        showBanner:(message,type) => { if (type === 'error') error('Unityの起動に失敗しました。'); }
      }, value => { loading.textContent = window.learningLoadingText + ' ' + Math.round(value * 100) + '%'; });
      loading.hidden = true;
    } catch (reason) {
      console.error(reason);
      error('学習画面を開けませんでした。');
    }
  };
  document.body.append(loader);
}
start();
