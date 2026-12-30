(() => {
  const scriptUrl = document.currentScript.src;
  const spokenBase = new URL("audio/", scriptUrl);
  const kanaBase = new URL("../kana-audio/", scriptUrl);
  const voices = ["aivis", "voicevox"];
  const player = new Audio();
  player.preload = "none";
  let active;
  let authorized = false;
  let timer;

  function stop() {
    active = null;
    clearTimeout(timer);
    player.onplaying = player.onended = player.onerror = null;
    player.pause();
  }

  window.learningSpokenCardAudio = {
    stop,
    play(item, voice, done) {
      const kana = /^kana_[ァ-ヺー]+$/.test(item);
      if ((!kana && !/^spoken_\d{3}$/.test(item)) || !voices[voice]) return false;
      const key = kana
        ? "kana-" + Array.from(item.slice(5), glyph => glyph.codePointAt(0).toString(16)).join("-")
        : item;
      stop();
      if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending)
        window.speechSynthesis.cancel();

      const request = {};
      active = request;
      const finish = success => {
        if (active !== request) return;
        stop();
        done(success);
      };
      player.onplaying = () => {
        authorized = true;
        clearTimeout(timer);
      };
      player.onended = () => {
        clearTimeout(timer);
        timer = setTimeout(() => finish(true), 180);
      };
      player.onerror = () => finish(false);
      timer = setTimeout(() => finish(false), 1800);
      const url = new URL(`${key}-${voices[voice]}.mp3?v=1`, kana ? kanaBase : spokenBase).href;
      try {
        player.volume = kana ? .65 : 1;
        if (player.src !== url) player.src = url;
        else player.currentTime = 0;
        player.play().catch(() => finish(false));
      } catch {
        finish(false);
      }
      return true;
    },
  };
  // Unlock the same media element during a real gesture without loading or
  // replaying a vocabulary clip on cards whose answer must stay hidden.
  const silence = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  window.addEventListener("click", event => {
    if (!event.isTrusted || authorized) return;
    if (active) {
      player.play().catch(() => {});
      return;
    }
    player.src = silence;
    player.play().then(() => {
      authorized = true;
      if (!active && player.src === silence) player.pause();
    }).catch(() => {});
  }, true);
  window.addEventListener("pagehide", stop);
})();
