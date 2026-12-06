/* Cena da tela inicial: praia animada e transição de câmera para o mapa do tesouro. */
(function (O) {
  'use strict';
  let cv, g, t = 0, timer = 0;
  function init() { cv = document.getElementById('cv-title'); g = cv.getContext('2d'); g.imageSmoothingEnabled = false; }
  function frame() { O.beach.draw(g, t); }
  function stop() { clearInterval(timer); timer = 0; if (O.koala) O.koala.stop(); }
  function start() {
    if (!cv) init();
    stop(); document.getElementById('title').classList.remove('leaving'); frame(); if (O.koala) O.koala.start();
    if (!O.ui.calm()) timer = setInterval(() => { t++; frame(); }, 110);
  }
  /* A câmera se afasta da praia e revela o mapa. */
  function leave(done) {
    stop(); frame();
    document.getElementById('title').classList.add('leaving');
    if (O.ui.calm()) { done(); return; }
    const snap = document.createElement('canvas'); snap.width = 320; snap.height = 180; snap.getContext('2d').drawImage(cv, 0, 0);
    const map = O.treasure.base(), f = O.pixel.proj(168, -18), t0 = performance.now(), dur = 1500;
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur), e = k * k * (3 - 2 * k), s = 1 - 0.9 * e, w = 320 * s, h = 180 * s;
      const fx = 160 + (f[0] - 160) * e, fy = 90 + (f[1] - 90) * e;
      g.globalAlpha = 1; g.drawImage(map, 0, 0);
      g.globalAlpha = k < 0.8 ? 1 : (1 - k) / 0.2;
      g.fillStyle = '#23394D'; g.fillRect(Math.round(fx - w / 2 - 1), Math.round(fy - h / 2 - 1), Math.round(w) + 2, Math.round(h) + 2);
      g.drawImage(snap, Math.round(fx - w / 2), Math.round(fy - h / 2), Math.round(w), Math.round(h));
      g.globalAlpha = 1;
      if (k < 1) requestAnimationFrame(step); else done();
    })(t0);
  }
  O.title = { start, stop, leave };
})(window.OCEANIA = window.OCEANIA || {});
