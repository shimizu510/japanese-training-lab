(() => {
  const button = document.getElementById("study-language");
  const key = "dramap.studyLanguage";
  const labels = new Map([
    [".learning-switcher-head > span", "开始学习日语"],
    [".learning-switcher-head > a", "测一测我的水平 · 3 分钟"],
    [".learning-axis:first-of-type .learning-axis-label strong", "选择学习内容"],
    [".learning-axis:first-of-type .learning-axis-label small", "你想练习什么？"],
    [".learning-axis:nth-of-type(2) .learning-axis-label strong", "选择学习级别"],
    [".learning-axis:nth-of-type(2) .learning-axis-label small", "从零基础到 JLPT N1"],
    ["[data-skill=characters] span", "假名与汉字"],
    ["[data-skill=words] span", "词汇"],
    ["[data-skill=grammar] span", "语法与阅读"],
    ["[data-skill=manga] span", "漫画"],
    ["[data-level=foundation] span", "零基础"],
  ]);
  const entries = Array.from(labels, ([selector, chinese]) => {
    const element = document.querySelector(selector);
    return element && { element, chinese, english: element.textContent };
  }).filter(Boolean);
  let chinese = false;
  try { chinese = localStorage.getItem(key) === "zh-CN"; } catch {}
  function render() {
    button.setAttribute("aria-pressed", String(chinese));
    for (const entry of entries) {
      entry.element.textContent = chinese ? entry.chinese : entry.english;
      entry.element.lang = chinese ? "zh-CN" : "en";
    }
  }
  button.addEventListener("click", () => {
    chinese = !chinese;
    try { localStorage.setItem(key, chinese ? "zh-CN" : "en"); } catch {}
    render();
  });
  render();
})();
