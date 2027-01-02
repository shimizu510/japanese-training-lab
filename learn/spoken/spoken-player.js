(() => {
  const scriptUrl = document.currentScript.src;
  const spokenBase = new URL("audio/", scriptUrl);
  const kanaBase = new URL("../kana-audio/", scriptUrl);
  const readingBase = new URL("../kanji-audio/", scriptUrl);
  const mangaBase = new URL("../manga-audio/", scriptUrl);
  const guidanceBase = new URL("../english-guidance/", scriptUrl);
  const guidanceVoices = ["", "michael/"]; // Heart uses the original URLs.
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

  // The same authored reading and voice share a single file with kanji cards.
  // Drop usage notes, affix markers and alternative dictionary entries.
  function vocabularyReading(text) {
    return text.split(/[/;…]/, 1)[0].replace(/\([^)]*\)|[～〜]/g, "").trim();
  }

  function readingKey(raw) {
    // A final parenthesized kanji is an annotation in the authored N1 text.
    const spoken = raw.trim().replace(/[（(][\u3400-\u9fff][）)]$/u, "").trim();
    if (!spoken || spoken.length > 150) return "";
    return "kanji-" + textHash(spoken);
  }

  function textHash(spoken) {
    let hash = 2166136261;
    for (let i = 0; i < spoken.length; i++)
      hash = Math.imul(hash ^ spoken.charCodeAt(i), 16777619);
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  window.learningSpokenCardAudio = {
    stop,
    cancelGuidance() { if (active?.guidance) stop(); },
    play(item, voice, done) {
      const kana = /^kana_[ァ-ヺー]+$/.test(item);
      const kanji = item.startsWith("kanji_");
      const vocabulary = item.startsWith("vocab_");
      const manga = /^manga-(?:foundation|n[1-5])-(?:[0-4]|answer)-\d{2}$/.test(item);
      const grammar = item.startsWith("grammar_");
      const guidance = item.startsWith("guidance_");
      const line = guidance ? item.slice(9).trim() : "";
      const key = guidance ? (line && line.length <= 240 ? "guidance-" + textHash(line) : "")
        : manga ? item
        : vocabulary ? readingKey(vocabularyReading(item.slice(6)))
        : grammar ? readingKey(item.slice(8))
        : kanji ? readingKey(item.slice(6))
        : kana ? "kana-" + Array.from(item.slice(5), glyph => glyph.codePointAt(0).toString(16)).join("-")
        : /^spoken_\d{3}$/.test(item) ? item : "";
      if (!key || !voices[voice]) return false;
      stop();
      if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending)
        window.speechSynthesis.cancel();

      const request = { guidance };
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
      const file = guidance ? `${guidanceVoices[voice]}${key}.mp3?v=2` : `${key}-${voices[voice]}.mp3?v=1`;
      const directory = guidance ? guidanceBase : manga ? mangaBase : (kanji || vocabulary || grammar) ? readingBase : kana ? kanaBase : spokenBase;
      const url = new URL(file, directory).href;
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
