/* Núcleo de pixel art: paleta, primitivas, fonte 5x7, projeção do mapa. Tudo é desenhado em código (Canvas 2D, 320x180). */
(function (O) {
  'use strict';
  const W = 320, H = 180;
  const C = {
    rr: '#F2619C', sl: '#E7BEF8', bm: '#93ABD9', lc: '#EDE986', lm: '#99E2D0', cs: '#F7A08B', pl: '#8AC996', ws: '#FAF6ED', dr: '#23394D',
    rrD: '#BE3F78', plD: '#5E9E72', plDD: '#3F7556', bmD: '#7F9ED1',
    sand: '#F1E2BC', sandD: '#DCC594', wet: '#CFB584', wood: '#B87A4B', woodD: '#8A5532', rock: '#6D8399', rockD: '#4A6075',
    ink: '#47302A', pa: '#FFD7A5', pb: '#F7BB85', pc: '#E8935D', page: '#DDEEF1'
  };
  let g;
  const use = c => { g = c; g.imageSmoothingEnabled = false; };
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const P = (x, y, c) => R(x, y, 1, 1, c);
  const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const disc = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.5) P(cx + x, cy + y, c); };
  function line(x0, y0, x1, y1, c, t = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, t, t, c);
  }
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };

  /* fonte 5x7 (só as letras usadas nos títulos) */
  const F = { A: '01110,10001,10001,11111,10001,10001,10001', C: '01111,10000,10000,10000,10000,10000,01111', D: '11110,10001,10001,10001,10001,10001,11110',
    E: '11111,10000,10000,11110,10000,10000,11111', I: '01110,00100,00100,00100,00100,00100,01110', L: '10000,10000,10000,10000,10000,10000,11111',
    N: '10001,11001,10101,10101,10011,10001,10001', O: '01110,10001,10001,10001,10001,10001,01110', S: '01111,10000,10000,01110,00001,00001,11110',
    T: '11111,00100,00100,00100,00100,00100,00100', V: '10001,10001,10001,10001,10001,01010,00100', X: '10001,10001,01010,00100,01010,10001,10001',
    Z: '11111,00001,00010,00100,01000,10000,11111', '.': '00000,00000,00000,00000,00000,01100,01100' };
  function text(s, x, y, k, col, adv = 6) {
    [...s].forEach((ch, n) => { const gl = F[ch]; if (!gl) return;
      gl.split(',').forEach((row, r) => [...row].forEach((b, c) => { if (b === '1') R(x + n * adv * k + c * k, y + r * k, k, k, col); })); });
  }
  const tw = (s, k, adv = 6) => s.length * adv * k - (adv - 5) * k;

  /* projeção equiretangular: o mapa cabe dentro do mar do pergaminho */
  const X0 = 65, Y0 = 31, S = 1.58;
  const proj = (lon, lat) => [X0 + ((lon < 0 ? lon + 360 : lon) - 108) * S, Y0 + (28 - lat) * S];
  const unproj = (x, y) => [108 + (x - X0) / S, 28 - (y - Y0) / S];

  function layers(m, n) { /* profundidade (1 = borda) de cada pixel dentro da máscara */
    const out = new Uint8Array(W * H); let cur = m;
    for (let k = 1; k <= n; k++) {
      const nx = new Uint8Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x; if (!cur[i]) continue;
        if ((x > 0 && !cur[i - 1]) || (x < W - 1 && !cur[i + 1]) || (y > 0 && !cur[i - W]) || (y < H - 1 && !cur[i + W])) out[i] = k; else nx[i] = 1;
      }
      cur = nx;
    }
    for (let i = 0; i < W * H; i++) if (cur[i]) out[i] = n + 1;
    return out;
  }

  O.pixel = { C, W, H, hash, R, P, disc, line, mk, use, text, tw, proj, unproj, layers };
})(window.OCEANIA = window.OCEANIA || {});
