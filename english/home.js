import {lessons, subjects, groups} from './material.js?v=four-choice';
import {read, route} from './progress.js?v=four-choice';

function link(parent, label, path) {
  const a = document.createElement('a');
  // Keep the release tag out of the progress key so old sessions resume.
  a.href = 'learn/' + path + '&v=grade5-session-parity';
  a.dataset.progressKey = path;
  const progress = read(path.includes('mode=vocabulary') ? path + ':spiral-retries' : path);
  const status = document.createElement('span');
  status.textContent = progress?.done ? '完了 ✓' : progress?.index ? `${progress.percent == null ? '' : progress.percent + '% · '}続きから →` : '→';
  a.append(label, status);
  parent.append(a);
}

groups.forEach((group, i) => {
  const title = document.createElement('strong');
  title.textContent = group[0] + ' – ' + group.at(-1);
  link(document.querySelector('#letters'), title, route('en_alphabet', i));
});

lessons.forEach(({title, theme}, i) => {
  const card = document.createElement('article');
  card.innerHTML = `<small>第${i+1}課</small><h3>${title}</h3><p>${theme}</p>`;
  for (const [mode, name] of Object.entries(subjects)) {
    link(card, name, route('en_g5', i, mode));
  }
  document.querySelector('#units').append(card);
});

function resume() {
  const start = document.querySelector('#start');
  const last = read('last');
  const current = [...document.querySelectorAll('main section div > a,article a')]
    .find(a => a.dataset.progressKey === last && !read(last.includes('mode=vocabulary') ? last + ':spiral-retries' : last)?.done);
  start.href = current?.href || 'learn/' + route('en_alphabet', 0) + '&v=grade5-session-parity';
  start.textContent = current ? '続きから学ぶ →' : 'アルファベットから始める →';
}
resume();
window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
