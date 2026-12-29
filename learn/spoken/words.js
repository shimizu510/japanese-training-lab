const dialog = document.querySelector("#word-chart");
const search = dialog.querySelector("input");
const list = dialog.querySelector("ol");
const status = dialog.querySelector("[data-result-count]");
let items;

function renderWords() {
  if (!items) return;
  const query = search.value.trim().normalize("NFKC").toLowerCase();
  const matches = items.filter(item => [
    item.japanese, item.reading, item.romaji, item.meaning, item.english, item.example, item.category,
  ].some(value => value.normalize("NFKC").toLowerCase().includes(query)));
  status.textContent = `${matches.length}件`;
  list.replaceChildren(...matches.map(item => {
    const row = document.createElement("li");
    const word = document.createElement("strong");
    word.textContent = item.japanese + " — " + item.meaning;
    const example = document.createElement("p");
    example.textContent = item.example;
    const note = document.createElement("small");
    note.textContent = item.note;
    row.append(word, example, note);
    return row;
  }));
}

document.querySelector('[aria-controls="word-chart"]').addEventListener("click", async () => {
  dialog.showModal();
  if (!items) {
    status.textContent = "表現一覧を読み込み中…";
    try {
      const response = await fetch("StreamingAssets/Content/spoken_vocabulary.json?v=spoken-v2");
      if (!response.ok) throw new Error("Catalog unavailable");
      items = (await response.json()).items;
    } catch {
      status.textContent = "一覧を読み込めませんでした。閉じてもう一度開いてください。";
      return;
    }
  }
  renderWords();
});
search.addEventListener("input", renderWords);
