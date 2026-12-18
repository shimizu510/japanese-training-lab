(function () {
  function studyLanguage() {
    const explicit = new URLSearchParams(location.search).get('studyLanguage');
    if (['en', 'zh-CN', 'ko-KR', 'id-ID'].includes(explicit)) return explicit;
    try { return localStorage.getItem('dramap.studyLanguage'); }
    catch (_) { return null; }
  }

  window.showKoreanLessonLoadError = function (container, kind, retryAction) {
    const language = studyLanguage();
    if (!container || !['ko-KR', 'zh-CN', 'id-ID'].includes(language)) return false;
    const chinese = language === 'zh-CN';
    const panel = document.createElement('div');
    panel.lang = language;
    const message = document.createElement('p');
    message.setAttribute('role', 'alert');
    const indonesian = language === 'id-ID';
    const messages = indonesian ? {
      player: 'Layar latihan gagal dibuka. Periksa koneksi Anda, lalu coba lagi.',
      manga: 'Gambar manga gagal dimuat. Periksa koneksi Anda, lalu coba lagi.',
      mangaCatalog: 'Daftar manga terbaru gagal dimuat. Periksa koneksi Anda, lalu coba lagi.',
      catalog: 'Materi belajar gagal dimuat. Periksa koneksi Anda, lalu coba lagi.'
    } : chinese ? {
      player: '无法打开学习画面。请检查网络连接后重试。',
      manga: '漫画图片加载失败。请检查网络连接后重试。',
      mangaCatalog: '最新漫画列表加载失败。请检查网络连接后重试。'
    } : {
      player: '학습 화면을 열지 못했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.',
      manga: '만화 이미지를 불러오지 못했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.',
      mangaCatalog: '최신 만화 목록을 불러오지 못했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.'
    };
    message.textContent = messages[kind] || (indonesian ? messages.catalog : chinese ? '学习资料加载失败。请检查网络连接后重试。' : '학습 자료를 불러오지 못했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = kind === 'manga' || kind === 'mangaCatalog' ? 'button red' : 'chart-open';
    retry.textContent = indonesian ? 'Coba lagi' : chinese ? '重试' : '다시 시도';
    retry.addEventListener('click', retryAction || (() => location.reload()));
    panel.append(message, retry);
    if (kind === 'catalog') container.dataset.lessonLoadError = "true";
    container.replaceChildren(panel);
    if (kind === 'player') container.style.display = 'block';
    return true;
  };
})();
