// Unity consumes native touch scrolling. Keep its taps, and reserve only the
// actual draggable tiles and active handwriting pad for continuous input.
(() => {
  const canvas = document.querySelector('#unity-canvas, #conversation-canvas');
  if (!canvas || window.lessonGestures) return;
  const tiles = [];
  let pad = null;
  window.lessonGestures = {
    clear() { tiles.length = 0; },
    reserve(left, top, right, bottom) { tiles.push({left, top, right, bottom}); },
    writing(left, top, right, bottom) { pad = right > left ? {left, top, right, bottom} : null; }
  };
  canvas.style.setProperty('touch-action', 'none', 'important');
  canvas.style.webkitTouchCallout = 'none';
  let finger = null;
  let animation = 0;

  function halt() {
    if (animation) cancelAnimationFrame(animation);
    animation = 0;
  }
  function glide(speed) {
    let previous = performance.now();
    function frame(time) {
      const dt = Math.min(34, Math.max(0, time - previous));
      previous = time;
      const before = window.scrollY;
      window.scrollBy({top: speed * dt, behavior:'instant'});
      speed *= Math.exp(-dt / 185);
      animation = Math.abs(speed) > .055 && before !== window.scrollY ? requestAnimationFrame(frame) : 0;
    }
    animation = requestAnimationFrame(frame);
  }

  function start(event) {
    halt();
    if (event.touches.length !== 1 || event.target !== canvas) {
      finger = null;
      return;
    }
    const touch = event.touches[0];
    const r = canvas.getBoundingClientRect();
    const x = (touch.clientX - r.left - canvas.clientLeft) / canvas.clientWidth;
    const y = (touch.clientY - r.top - canvas.clientTop) / canvas.clientHeight;
    const inside = box => box.left <= x && x <= box.right && box.top <= y && y <= box.bottom;
    if ((pad && inside(pad)) || tiles.some(inside)) {
      finger = null;
      return;
    }
    finger = {id:touch.identifier, x:touch.clientX, y:touch.clientY, last:touch.clientY,
      time:event.timeStamp, speed:0, scrolling:false};
  }

  function move(event) {
    const state = finger;
    if (!state || event.touches.length !== 1) return;
    const touch = event.touches[0];
    if (state.id !== touch.identifier) return;
    if (!state.scrolling) {
      const dx = Math.abs(state.x - touch.clientX), dy = Math.abs(state.y - touch.clientY);
      if (Math.max(dx, dy) < 7) return;
      if (dx > dy) { finger = null; return; }
      state.scrolling = true;
      // End the Unity press so releasing the finger cannot select an answer.
      const cancel = new Event('touchcancel', {bubbles:true});
      Object.defineProperties(cancel, {
        touches:{value:[]}, targetTouches:{value:[]}, changedTouches:{value:event.changedTouches}
      });
      canvas.dispatchEvent(cancel);
    }
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
    const distance = state.last - touch.clientY;
    const elapsed = Math.max(8, event.timeStamp - state.time);
    state.speed = .45 * state.speed + .55 * distance / elapsed;
    state.time = event.timeStamp;
    state.last = touch.clientY;
    window.scrollBy({top:distance, behavior:'instant'});
  }

  function finish(event) {
    if (!event.isTrusted) return;
    const state = finger;
    finger = null;
    if (!state?.scrolling) return;
    event.stopImmediatePropagation();
    if (event.cancelable) event.preventDefault();
    if (event.type === 'touchend' && event.timeStamp - state.time < 90 && Math.abs(state.speed) > .16)
      glide(Math.max(-2, Math.min(2, state.speed)));
  }

  window.addEventListener('touchstart', start, {capture:true, passive:true});
  window.addEventListener('touchmove', move, {capture:true, passive:false});
  window.addEventListener('touchend', finish, {capture:true, passive:false});
  window.addEventListener('touchcancel', finish, {capture:true, passive:false});
  window.addEventListener('pagehide', () => { finger = null; halt(); });
  canvas.addEventListener('wheel', event => {
    if (event.ctrlKey || !event.deltaY || !event.cancelable) return;
    halt();
    event.preventDefault();
    event.stopImmediatePropagation();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    window.scrollBy({top:event.deltaY * scale, behavior:'instant'});
  }, {capture:true, passive:false});
})();
