const dialog = document.querySelector("#word-chart");
const search = dialog.querySelector("input");
const list = dialog.querySelector("ol");
const status = dialog.querySelector("[data-result-count]");
const language = document.documentElement.lang;
const [meaningKey, categoryKey, countLabel, loadingLabel, failureLabel] = ({
  "zh-CN": ["meaningZh", "categoryZh", count => `${count} 个表达`, "正在加载表达列表…", "无法加载列表。请关闭后重新打开。"],
  "ko-KR": ["meaningKo", "categoryKo", count => `표현 ${count}개`, "표현 목록을 불러오는 중…", "목록을 불러올 수 없어요. 닫았다가 다시 열어 주세요."],
  "id-ID": ["meaningId", "categoryId", count => `${count} ungkapan`, "Memuat daftar ungkapan…", "Daftar gagal dimuat. Tutup lalu buka kembali."],
})[language] ?? ["english", "categoryEn", count => `${count} ${count === 1 ? "expression" : "expressions"}`, "Loading expressions…", "Could not load the list. Close it and try again."];
let items;

function renderWords() {
  if (!items) return;
  const query = search.value.trim().normalize("NFKC").toLowerCase();
  const matches = items.filter(item => [
    item.japanese, item.reading, item.romaji, item[meaningKey], item.example, item[categoryKey],
  ].some(value => value.normalize("NFKC").toLowerCase().includes(query)));
  status.textContent = countLabel(matches.length);
  list.replaceChildren(...matches.map(item => {
    const row = document.createElement("li");
    const word = document.createElement("strong");
    word.lang = "ja";
    word.dataset.userText = "";
    word.textContent = item.japanese;
    const meaning = document.createElement("span");
    meaning.dataset.userText = "";
    meaning.textContent = " — " + item[meaningKey];
    const example = document.createElement("p");
    example.lang = "ja";
    example.dataset.userText = "";
    example.textContent = item.example;
    const category = document.createElement("small");
    category.dataset.userText = "";
    category.textContent = item[categoryKey];
    const usage = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Usage note in Japanese";
    const note = document.createElement("p");
    note.lang = "ja";
    note.dataset.userText = "";
    note.textContent = item.note;
    usage.append(summary, note);
    row.append(word, meaning, example, category, usage);
    return row;
  }));
}

document.querySelector('[aria-controls="word-chart"]').addEventListener("click", async () => {
  dialog.showModal();
  if (!items) {
    status.textContent = loadingLabel;
    try {
      const response = await fetch("StreamingAssets/Content/spoken_vocabulary.json?v=spoken-i18n-v1");
      if (!response.ok) throw new Error("Catalog unavailable");
      items = (await response.json()).items;
    } catch {
      status.textContent = failureLabel;
      return;
    }
  }
  renderWords();
});
search.addEventListener("input", renderWords);
