(() => {
  const boards = {
    ideas: ["LIVE ideas", "What should Yuji do on the next Japan walk?",
      "For example: when a rose gift comes in, describe the view in ten seconds."],
    chat: ["Free chat", "Say hello or start a conversation in any language.",
      "For example: Where did you watch the last LIVE from?"],
    japanese: ["日本語だけ", "日本語で気軽に話しましょう。短い文や間違いも歓迎。添削は頼まれたときに。",
      "たとえば「今日、ラーメンを食べました。みんなは？」"],
  };
  const $ = (id) => document.getElementById(id);
  const url = new URL(location.href);
  const requested = url.searchParams.get("board");
  const board = Object.hasOwn(boards, requested) ? requested : "ideas";
  const endpoint = "https://us-central1-poketquest-3a73d.cloudfunctions.net/learningCommunity";
  const hiddenKey = "jtl-community-hidden";
  const form = $("compose");
  const dialog = $("report");
  let hidden = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(hiddenKey) || "[]");
    if (Array.isArray(saved)) hidden = new Set(saved);
  } catch { /* Hiding still works for this page. */ }
  let posts = [];
  let next = null;
  let parent = null;
  let reportId = null;
  let loading = false;

  const [title, prompt, example] = boards[board];
  $("board-title").textContent = title;
  $("board-prompt").textContent = prompt;
  $("message").placeholder = example;
  if (board === "japanese") {
    for (const id of ["board-title", "board-prompt", "message"]) $(id).lang = "ja";
  }
  document.querySelector(`[data-board="${board}"]`).setAttribute("aria-current", "page");

  async function request(parameters, write = false) {
    const data = { board, ...parameters };
    const response = await fetch(write ? endpoint : `${endpoint}?${new URLSearchParams(data)}`, {
      ...(write && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(response.status);
    return response.json();
  }

  function setReply(post) {
    parent = post?.id || null;
    $("reply-banner").hidden = !parent;
    $("reply-label").textContent = post ? `Replying to ${post.name || "Anonymous"}` : "";
    if (post) $("message").focus();
  }

  function action(label, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "community-action";
    button.textContent = label;
    button.addEventListener("click", handler);
    return button;
  }

  function hide(post) {
    hidden.add(post.id);
    try { localStorage.setItem(hiddenKey, JSON.stringify([...hidden])); } catch { /* Page-only fallback. */ }
    if (parent === post.id) setReply(null);
    render();
    $("refresh").focus();
    $("feedback").textContent = "Post hidden on this device.";
  }

  function render() {
    const list = $("posts");
    const visible = new Map(posts.filter((post) => !hidden.has(post.id)).map((post) => [post.id, post]));
    const cards = [...visible.values()].map((post) => {
      const card = document.createElement("article");
      card.className = "community-post";
      card.id = `post-${post.id}`;
      const meta = document.createElement("div");
      meta.className = "community-meta";
      const author = document.createElement("strong");
      author.textContent = post.name || "Anonymous";
      author.dir = "auto";
      const time = document.createElement("time");
      time.dateTime = post.createdAt;
      time.textContent = new Date(post.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
      meta.append(author, " · ", time);
      if (post.parent) {
        const original = visible.get(post.parent);
        const context = document.createElement(original ? "a" : "span");
        context.className = "community-parent";
        if (original) context.href = `#post-${original.id}`;
        context.textContent = original ? `↳ Reply to ${original.name || "Anonymous"}` : "↳ Reply to an unavailable post";
        card.append(context);
      }
      const body = document.createElement("p");
      body.dir = "auto";
      body.textContent = post.body;
      card.append(meta, body, action("Reply", () => setReply(post)), action("Hide", () => hide(post)),
        action("Report", () => {
          reportId = post.id;
          $("report-form").reset();
          $("report-status").textContent = "";
          dialog.showModal();
        }));
      return card;
    });
    list.replaceChildren(...cards);
    $("list-status").textContent = cards.length ? "" : posts.length ? "All loaded posts are hidden." : "No posts yet. Leave the first message!";
    $("more").hidden = !next;
  }

  async function load(older = false) {
    if (loading) return;
    loading = true;
    $("more").disabled = $("refresh").disabled = true;
    $("list-status").textContent = "Loading posts…";
    try {
      const result = await request(older ? { before: next } : {});
      posts = older ? [...new Map([...posts, ...result.items].map((post) => [post.id, post])).values()] : result.items;
      next = result.next;
      render();
      $("send").disabled = false;
    } catch {
      $("list-status").textContent = "Could not load posts. Try Refresh.";
    } finally {
      loading = false;
      $("more").disabled = $("refresh").disabled = false;
    }
  }

  function errorText(error, fallback) {
    if (error.message === "429") return "Please wait a little and try again.";
    if (error.message === "404") return "This post is no longer available. Try Refresh.";
    return fallback;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    if (!fields.body.trim()) {
      $("feedback").textContent = "Write a message first.";
      return;
    }
    $("send").disabled = true;
    $("feedback").textContent = "Posting…";
    try {
      await request({ ...fields, action: "post", parent }, true);
      if ($("message").value === fields.body) $("message").value = "";
      setReply(null);
      $("feedback").textContent = "Your message was posted.";
      await load();
    } catch (error) {
      $("feedback").textContent = errorText(error, "Could not post. Your message is still here.");
    } finally {
      $("send").disabled = false;
    }
  });
  $("report-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const send = event.submitter;
    send.disabled = true;
    $("report-status").textContent = "Sending report…";
    try {
      await request({ action: "report", id: reportId, reason: $("reason").value }, true);
      if (dialog.open) dialog.close();
      $("feedback").textContent = "Report sent privately.";
      await load();
    } catch (error) {
      $("report-status").textContent = errorText(error, "Could not send the report. Try again.");
    } finally {
      send.disabled = false;
    }
  });
  $("cancel-reply").addEventListener("click", () => { setReply(null); $("message").focus(); });
  $("cancel-report").addEventListener("click", () => dialog.close());
  $("refresh").addEventListener("click", () => load());
  $("more").addEventListener("click", () => load(true));
  load();
})();
