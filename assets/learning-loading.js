(() => {
  const messages = {
    en: "Loading lesson…",
    "zh-CN": "正在加载学习资料…",
    "ko-KR": "학습 자료를 불러오는 중…",
    "id-ID": "Memuat materi…",
  };
  const incoming = new URLSearchParams(location.search).get("studyLanguage");
  let stored;
  try { stored = localStorage.getItem("dramap.studyLanguage"); } catch {}
  const language = [incoming, stored].find(value => Object.hasOwn(messages, value)) ?? "en";
  window.learningLoadingText = messages[language];
  for (const label of document.querySelectorAll("[data-learning-loading]")) {
    label.lang = language;
    label.textContent = messages[language];
  }
})();
