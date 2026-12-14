(() => {
  const url = new URL(location.href);
  const language = url.searchParams.get("studyLanguage");
  if (!["en", "zh-CN", "ko-KR", "id-ID"].includes(language)) return;

  try {
    localStorage.setItem("dramap.studyLanguage", language);
    url.searchParams.delete("studyLanguage");
    history.replaceState(history.state, "", url);
  } catch (_) {
    // Keep the incoming setting in the URL if persistence is unavailable.
  }
})();
