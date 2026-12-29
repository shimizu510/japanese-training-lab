import {wordTopics, wordSets} from '../grade-five-words.js?v=grade5-session-parity';
import {read, route} from '../progress.js';

const host = document.querySelector('#word-topics');
const search = document.querySelector('#word-search');
const empty = document.querySelector('#word-empty');
const resume = document.querySelector('#word-resume');
const last = read('lastGradeFiveWords');
let finishedSets = 0;

document.querySelector('#scope').textContent =
  `${wordSets.reduce((count, set) => count + set.words.length, 0)}語句を${wordTopics.length}テーマに分けて練習できます。単語を紹介し、意味とつづりの4択を交え、前に学んだ語も出題します。`;

function addResume(key, progress, link) {
  if (key !== last || !progress?.spiral || !progress.index || progress.done) return;
  resume.hidden = false;
  resume.href = link.href;
}

const topics = wordTopics.map((topic, topicIndex) => {
  const card = document.createElement('article');
  const title = document.createElement('h2');
  title.textContent = topic.title;
  card.append(title);
  const entries = topic.sets.map(set => {
    const i = set.unit;
    const key = route('en_g5', i, 'lexicon');
    const progress = read(key + ':spiral-retries');
    if (progress?.spiral && progress.done) finishedSets++;
    const link = document.createElement('a');
    link.href = '../learn/' + key + '&v=grade5-session-parity';
    const state = document.createElement('span');
    state.textContent = progress?.spiral && progress.done ? '完了 ✓' : progress?.spiral && progress.index ? `${progress.percent == null ? '' : progress.percent + '% · '}続きから →` : '学習する →';
    link.append(`${set.title} · ${set.words.length}語句`, state);
    const list = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = '収録語句を見る';
    const words = document.createElement('ul');
    for (const [word, meaning] of set.words) {
      const li = document.createElement('li');
      const english = document.createElement('strong');
      english.lang = 'en';
      english.textContent = word;
      li.append(english, '　' + meaning);
      words.append(li);
    }
    list.append(summary, words);
    const entry = document.createElement('div');
    entry.append(link, list);
    card.append(entry);
    addResume(key, progress, link);
    return {entry, list, items:words.children, words:set.words};
  });
  let wholeTopic;
  if (topic.sets.length > 1) {
    const key = route('en_g5', topicIndex, 'topic');
    const progress = read(key + ':spiral-retries');
    wholeTopic = document.createElement('a');
    wholeTopic.href = '../learn/' + key + '&v=grade5-session-parity';
    wholeTopic.textContent = 'テーマ全体を続けて学ぶ';
    if (progress?.index && !progress.done) wholeTopic.textContent += ' · 続きから';
    card.append(wholeTopic);
    addResume(key, progress, wholeTopic);
  }
  host.append(card);
  return {card, title:topic.title, entries, wholeTopic};
});

document.querySelector('#word-progress').textContent = `完了 ${finishedSets} / ${wordSets.length}セット`;

const normalize = text => text.normalize('NFKC').replaceAll('’', "'").toLowerCase();
search.addEventListener('input', () => {
  const query = normalize(search.value.trim());
  let found = false;
  for (const {card, title, entries, wholeTopic} of topics) {
    const topicMatches = normalize(title).includes(query);
    for (const {entry, list, items, words} of entries) {
      const matches = words.map(pair => normalize(pair.join(' ')).includes(query));
      entry.hidden = !topicMatches && !matches.some(Boolean);
      list.open = Boolean(query && !topicMatches && !entry.hidden);
      for (let i = 0; i < matches.length; i++) {
        items[i].hidden = !topicMatches && !matches[i];
      }
    }
    if (wholeTopic) wholeTopic.hidden = !topicMatches;
    card.hidden = entries.every(({entry}) => entry.hidden);
    found ||= !card.hidden;
  }
  empty.hidden = found;
});

window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
