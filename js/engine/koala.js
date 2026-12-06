/* Coala dorminhoco num galho que vem da direita da tela. Canvas próprio (180x146), desenhado em código.
   Animação: bolha no nariz que cresce e murcha, respiração, orelha que mexe, "z z z", folhas e nuvens ao vento. */
(function (O) {
  'use strict';
  const X = O.pixel, C = X.C, hash = X.hash, R = X.R, P = X.P, line = X.line;
  const KW = 180, KH = 146, OY = 30, CYCLE = 44; /* OY: desloca a cena para baixo; o céu cobre a altura toda */
  const K = { fur: '#B9BFD8', furL: '#D3D8EA', furD: '#939CBD', ear: '#F7B8CC', br: '#B87A4B', brD: '#8A5532', brDD: '#6B3F22', lf: '#8AC996', lfD: '#5E9E72', lfDD: '#3F7556' };
  const sky = ['#DDEEF1', '#D0E4F2', '#C3DAF0', '#B6D0EC'], bandEnd = [36, 76, 112, KH];
  let cv, g, base, timer = 0, t = 0;

  const ell = (cx, cy, rx, ry, col) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx + 0.3) + (y * y) / (ry * ry + 0.3) <= 1) P(Math.round(cx + x), Math.round(cy + y), col); };
  const part = (cx, cy, rx, ry, col) => { ell(cx, cy, rx + 1, ry + 1, C.dr); ell(cx, cy, rx, ry, col); }; /* forma com contorno escuro */
  const rot = (cx, cy, rx, ry, a, col) => { const c = Math.cos(a), s = Math.sin(a), m = Math.ceil(Math.max(rx, ry)) + 1;
    for (let y = -m; y <= m; y++) for (let x = -m; x <= m; x++) { const u = x * c + y * s, v = -x * s + y * c; if ((u * u) / (rx * rx) + (v * v) / (ry * ry) <= 1) P(Math.round(cx + x), Math.round(cy + y), col); } };
  const leaf = (x, y, a, len, sway) => { const aa = a + sway, cx = x + Math.cos(aa) * len, cy = y + Math.sin(aa) * len; rot(cx, cy, len + 1, 3, aa, C.dr); rot(cx, cy, len, 2, aa, K.lf); line(x, y, x + Math.cos(aa) * len * 1.8, y + Math.sin(aa) * len * 1.8, K.lfD, 1); };
  const bY = x => 78 + (x - 100) * 0.06, bH = x => 2 + (x - 30) / 150 * 4.2;

  function build() {
    const c = document.createElement('canvas'); c.width = KW; c.height = KH; X.use(c.getContext('2d'));
    /* céu: sai da areia da página com pontilhado e vai ficando mais azul */
    for (let y = 0; y < KH; y++) { const i = bandEnd.findIndex(e => y < e); R(0, y, KW, 1, sky[i]); }
    for (let x = 0; x < KW; x++) { for (let y = 0; y < 8; y++) { const k = y < 3 ? 0.8 : y < 6 ? 0.5 : 0.2; if (hash(x, y + 50) < k) P(x, y, y < 4 ? '#F1E2BC' : '#E8EBD6'); } }
    for (let i = 1; i < 4; i++) for (let x = i % 2; x < KW; x += 2) P(x, bandEnd[i - 1] - 1, sky[i]);
    c.getContext('2d').translate(0, OY); X.use(c.getContext('2d'));
    ell(30, 36, 11, 11, '#FBF6C9'); ell(30, 36, 8, 8, '#F7F3B8'); /* sol suave */
    /* galho: vem da borda direita, afina até a ponta */
    for (let x = 26; x < KW; x++) { const cy = bY(Math.max(x, 30)), h0 = bH(Math.max(x, 30)), h = x < 30 ? h0 * Math.sqrt(1 - Math.pow((30 - x) / 4, 2)) : h0;
      const top = Math.round(cy - h), bot = Math.round(cy + h);
      R(x, top - 1, 1, 1, C.dr); R(x, bot + 1, 1, 1, C.dr);
      for (let y = top; y <= bot; y++) P(x, y, y <= top + 1 ? K.br : y >= bot - 1 ? K.brDD : (x + y) % 9 === 0 ? K.brDD : K.brD); }
    R(25, Math.round(bY(30) - 2), 1, 5, C.dr); R(27, Math.round(bY(30) - 1), 2, 3, K.br); /* ponta arredondada com miolo claro */
    for (let x = 60; x < KW; x += 13) R(x + (hash(x, 3) * 5 | 0), Math.round(bY(x)) - 1, 3, 1, K.brDD); /* sulcos da casca */
    return c;
  }

  function frame() {
    const s = 0.5 - 0.5 * Math.cos(2 * Math.PI * t / CYCLE), b = s > 0.55 ? 0 : 1, wob = Math.sin(t / 7);
    X.use(g); g.clearRect(0, 0, KW, KH); g.drawImage(base, 0, 0); g.save(); g.translate(0, OY); X.use(g);
    /* nuvens devagar */
    [[40, 20, 0.05], [120, 12, 0.035]].forEach(c => { const x = ((c[0] + t * c[2] * 3) % (KW + 40)) - 20;
      [[0, 0, 5], [6, 1, 4], [-6, 2, 3]].forEach(p => ell(x + p[0], c[1] + p[1], p[2], Math.max(2, p[2] - 1), '#FAF6ED')); R(x - 8, c[1] + 4, 17, 1, '#E7E2F3'); });
    /* folhas do galho (balançam) */
    const sw = a => Math.sin(t / 9 + a) * 0.18;
    /* cada folha nasce de um raminho preso ao galho (x, lado, ângulo) */
    [[38, -1, -2.3], [47, -1, -1.2], [36, 1, 2.3], [45, 1, 1.5], [27, 0, 3.1], [150, -1, -1.7], [161, -1, -0.8], [146, 1, 1.5], [158, 1, 2.1], [171, 1, 1.2]].forEach((l, i) => {
      const x = l[0], sd = l[1], cy = bY(x), edge = sd === 0 ? 0 : sd * (bH(x) + 1), bx = x, by = cy + edge, ex = bx + Math.cos(l[2]) * 5, ey = by + Math.sin(l[2]) * 5;
      if (sd !== 0) { line(bx, by, ex, ey, C.dr, 3); line(bx, by, ex, ey, K.br, 1); }
      leaf(sd === 0 ? bx : ex, sd === 0 ? cy : ey, l[2], 6, sw(i)); });
    /* corpo (respira: sobe 2px ao inspirar, ancorado no galho) */
    const ry = 10 + b; part(110, 72 - ry, 25, ry, K.fur);
    ell(110, 72 - ry + 2, 19, 2, K.furL); /* brilho no dorso */
    part(131, 68, 8, 6, K.furD); /* garupa */
    part(132, 77, 5, 5, K.furD); ell(131, 80, 2, 1, K.ear); /* perninha que pende, com almofadinha */
    /* orelhas e cabeça */
    const tw = (t % 66) > 62 ? 1 : 0;
    part(65, 47 - tw, 7, 7, K.fur); ell(65, 47 - tw, 4, 4, K.ear); ell(64, 44 - tw, 2, 1, K.furL);
    part(93, 47, 7, 7, K.fur); ell(93, 47, 4, 4, K.ear); ell(94, 44, 2, 1, K.furL);
    part(79, 58, 16, 13, K.fur);
    ell(79, 52, 10, 3, K.furL); /* testa clara */
    /* rosto: olhinhos fechados, nariz grande, bochechas */
    [[68, 58], [83, 58]].forEach(e => { P(e[0], e[1], C.dr); P(e[0] + 1, e[1] + 1, C.dr); P(e[0] + 2, e[1] + 1, C.dr); P(e[0] + 3, e[1] + 1, C.dr); P(e[0] + 4, e[1], C.dr); });
    ell(65, 64, 3, 2, C.cs); ell(88, 64, 3, 2, C.cs);
    ell(75, 63, 5, 4, C.dr); P(73, 61, '#6B7AA3'); P(74, 61, '#6B7AA3'); P(73, 62, '#6B7AA3');
    P(74, 68, C.dr); P(75, 69, C.dr); P(76, 69, C.dr); P(77, 68, C.dr); /* bocuinha */
    /* bracinhos abraçando o galho */
    part(64, 76, 5, 4, K.fur); part(91, 76, 5, 4, K.fur);
    [[62, 80], [64, 80], [66, 80], [89, 80], [91, 80], [93, 80]].forEach(p => P(p[0], p[1], C.ws));
    /* bolha de ranho: cresce e murcha */
    const r = Math.round(1.2 + 5.8 * s), bx = 70 - r - 1, by = 64 - Math.round(r * 0.2);
    if (r > 1) { R(70 - Math.min(3, r), 64, Math.min(3, r), 1, '#93ABD9');
      ell(bx, by, r + 1, r + 1, '#7F9ED1'); ell(bx, by, r, r, '#E4F3F8');
      ell(bx + 1, by + 1, Math.max(1, r - 2), Math.max(1, r - 2), '#CFE7F3');
      if (r > 3) { R(bx - r + 2, by - r + 2, 2, 1, C.ws); P(bx - r + 2, by - r + 3, C.ws); } }
    /* z z z */
    [0, 22, 44].forEach((o, i) => { const q = ((t + o) % 66) / 66, x = 98 + q * 24 + wob * 1.5, y = 42 - q * 26, k = i === 1 ? 2 : 1;
      g.globalAlpha = q > 0.75 ? (1 - q) / 0.25 : 1;
      ['1111', '0011', '0110', '1111'].forEach((row, ry2) => [...row].forEach((v, cx) => v === '1' && R(x + cx * (k === 2 ? 1 : 1), y + ry2 * (k === 2 ? 1 : 1), 1, 1, '#6B7AA3')));
      if (k === 2) R(x, y - 1, 4, 1, '#6B7AA3'); g.globalAlpha = 1; });
    /* brilhinhos */
    [[18, 62], [150, 40], [172, 70], [52, 24]].forEach((p, k) => { const q = (t + k * 9) % 30; if (q < 5) { const a = q < 3 ? 1 : 0; P(p[0], p[1], C.ws); P(p[0] - 1 - a, p[1], C.ws); P(p[0] + 1 + a, p[1], C.ws); P(p[0], p[1] - 1 - a, C.ws); P(p[0], p[1] + 1 + a, C.ws); } });
    g.restore();
  }

  function init() { cv = document.getElementById('cv-koala'); if (!cv) return false; g = cv.getContext('2d'); g.imageSmoothingEnabled = false; base = build(); return true; }
  function stop() { clearInterval(timer); timer = 0; }
  function start() {
    if (!cv && !init()) return;
    stop(); t = 14; frame(); /* t=14: bolha grande, pose de foto para o modo "reduzir animações" */
    if (!O.ui.calm()) timer = setInterval(() => { t++; frame(); }, 110);
  }
  O.koala = { start, stop };
})(window.OCEANIA = window.OCEANIA || {});
