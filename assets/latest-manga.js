(function () {
  'use strict';
  var root = document.querySelector('[data-latest-manga]');
  if (!root) return;
  var studyLanguage = new URLSearchParams(location.search).get('studyLanguage');
  if (!['en', 'zh-CN', 'ko-KR', 'id-ID'].includes(studyLanguage)) {
    try { studyLanguage = localStorage.getItem('dramap.studyLanguage'); } catch (_) {}
  }
  var chinese = studyLanguage === 'zh-CN';
  var indonesian = studyLanguage === 'id-ID';
  var isReader = root.hasAttribute('data-manga-reader');
  var storyId = new URLSearchParams(location.search).get('story');
  var summary = root.querySelector('[data-latest-manga-summary]');
  var image = root.querySelector('[data-latest-manga-image]');
  var buttons = root.querySelectorAll('[data-latest-manga-language]');

  fetch(new URL('assets/manga-catalog.json?v=20261217-id-manga', document.baseURI), { cache: 'no-cache' })
    .then(function (response) {
      if (!response.ok) throw new Error('Catalog unavailable');
      return response.json();
    })
    .then(function (items) {
      var published = items.filter(function (item) {
        return item && Date.parse(item.publishedAt) <= Date.now() && item.title &&
          item.summary && item.lessonUrl && item.images && item.images.en && item.images.ja;
      });
      var manga = isReader
        ? published.find(function (item) { return item.id === storyId; })
        : published.sort(function (a, b) { return Date.parse(b.publishedAt) - Date.parse(a.publishedAt); })[0];
      if (!manga) throw new Error('Manga unavailable');

      var title = root.querySelector('[data-latest-manga-title]');
      function setLanguage(language) {
        var japanese = language === 'ja';
        title.textContent = indonesian && manga.titleId ? manga.titleId : chinese && manga.titleZh ? manga.titleZh : japanese && manga.titleJa ? manga.titleJa : manga.title;
        summary.textContent = indonesian && manga.summaryId ? manga.summaryId : chinese && manga.summaryZh ? manga.summaryZh : japanese && manga.summaryJa ? manga.summaryJa : manga.summary;
        image.src = manga.images[language];
        image.alt = (indonesian ? (japanese ? 'Edisi bahasa Jepang: ' : 'Edisi bahasa Inggris: ') : japanese ? '日本語版：' : 'English edition: ') + title.textContent;
        image.hidden = false;
        buttons.forEach(function (button) {
          var active = button.dataset.latestMangaLanguage === language;
          if (indonesian) {
            const label = button.dataset.latestMangaLanguage === 'ja' ? 'Bahasa Jepang' : 'Bahasa Inggris';
            const level = button.querySelector('[data-latest-manga-ja-level]');
            if (level) {
              const firstText = Array.from(button.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
              if (firstText) firstText.textContent = label + ' ';
            } else button.textContent = label;
          }
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      }

      root.querySelector('[data-latest-manga-ja-level]').textContent =
        '· ' + (manga.levelLabel || 'JLPT ' + manga.level);
      root.querySelectorAll('[data-latest-manga-link]').forEach(function (link) {
        if (isReader && !manga.articleUrl) { link.hidden = true; return; }
        link.href = isReader ? manga.articleUrl : manga.lessonUrl;
      });
      buttons.forEach(function (button) {
        button.addEventListener('click', function () { setLanguage(button.dataset.latestMangaLanguage); });
      });
      setLanguage(isReader || indonesian || chinese ? 'ja' : 'en');
      root.hidden = false;
      root.style.removeProperty('display');
    })
    .catch(function () { if (isReader) summary.textContent = (indonesian ? 'Manga ini gagal dimuat.' : 'This manga could not be loaded.'); });
})();
