const player = document.querySelector("#player");
const status = document.querySelector("#status");
const synth = window.speechSynthesis;
let active = null;
let speech = null;
let playbackId = 0;

function stop(message = "") {
  playbackId += 1;
  const previous = active;
  active = null;
  speech = null;
  previous?.setAttribute("aria-pressed", "false");
  player.onended = null;
  player.onerror = null;
  player.pause();
  synth?.cancel();
  status.textContent = message;
}

document.querySelector("#stop").addEventListener("click", () => stop("再生を停止しました。"));
window.addEventListener("pagehide", () => stop());

for (const button of document.querySelectorAll("[data-file], [data-speech]")) {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    const wasPlaying = active === button;
    stop();
    if (wasPlaying) return;
    active = button;
    const request = playbackId;
    button.setAttribute("aria-pressed", "true");
    status.textContent = `${button.textContent}を再生中…`;
    const finish = (message = "") => {
      if (request === playbackId) stop(message);
    };

    if (button.dataset.file) {
      const file = new URL(`audio/${button.dataset.file}.mp3`, location.href).href;
      if (player.src !== file) player.src = file;
      else player.currentTime = 0;
      player.onended = () => finish();
      player.onerror = () => finish("音声を読み込めませんでした。もう一度お試しください。");
      player.play().catch(error => {
        if (error.name !== "AbortError") finish("音声を再生できませんでした。もう一度お試しください。");
      });
      return;
    }

    if (!synth || !window.SpeechSynthesisUtterance) {
      finish("このブラウザでは端末の読み上げが利用できません。");
      return;
    }
    speech = new SpeechSynthesisUtterance(button.dataset.speech);
    const current = speech;
    speech.lang = "ja-JP";
    speech.rate = 0.86;
    speech.pitch = 0.96;
    const voices = synth.getVoices();
    const isJapanese = voice => /^ja(?:[-_]|$)/i.test(voice.lang);
    const voice = voices.find(candidate => isJapanese(candidate) && candidate.localService)
      || voices.find(isJapanese);
    if (voice) speech.voice = voice;
    speech.onend = () => { if (speech === current) finish(); };
    speech.onerror = () => { if (speech === current) finish("端末の読み上げを利用できませんでした。"); };
    synth.speak(speech);
  });
}
