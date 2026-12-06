/* Mapa do tesouro: pergaminho em pixel art com a Oceania, rota tracejada, bússola e navio pirata. */
(function (O) {
  'use strict';
  const X = O.pixel, C = X.C, W = X.W, H = X.H, hash = X.hash, R = X.R, P = X.P, disc = X.disc, line = X.line;
  const K = { seaA: '#8FB7C3', seaB: '#86AEBC', foam: '#D4E9E9', foam2: '#B3D4D8', sandA: '#E7AE74', sandB: '#D08F57', rim: '#F6D9A5', gA: '#79A257', gB: '#5E9048', gC: '#3F7A46', path: '#8C3A3A', arc: '#D6ECEE' };
  const ROUTE = ['aus', 'nzl', 'ncl', 'vut', 'fji', 'tga', 'sam', 'mhl', 'haw', 'pyf'];
  let base = null, arcs = [];

  function parchment() {
    const top = x => 20 + Math.floor(hash(x >> 1, 11) * 2) + (x > 126 && x < 136 ? 5 - Math.abs(x - 131) : 0), bot = x => 160 - Math.floor(hash(x >> 1, 12) * 2) - (x > 188 && x < 200 ? 4 - Math.abs(x - 194) % 4 : 0);
    const inP = (x, y) => x >= 20 && x < 300 && y >= top(x) && y <= bot(x);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!inP(x, y)) continue;
      const e = !inP(x - 1, y) || !inP(x + 1, y) || !inP(x, y - 1) || !inP(x, y + 1);
      const d = Math.min(x - 20, 299 - x, y - top(x), bot(x) - y), n = hash(x, y);
      P(x, y, e ? C.ink : d < 3 ? C.pc : d < 6 ? C.pb : n < 0.05 ? C.pb : C.pa);
    }
    [[40, 44, 12, 1], [60, 130, 9, 1], [256, 60, 10, 1], [262, 142, 8, 1]].forEach(c => { line(c[0], c[1], c[0] + c[2], c[1] + 3, C.pc, 1); line(c[0] + c[2], c[1] + 3, c[0] + c[2] + 3, c[1] + 2, C.pb, 1); });
  }
  function roll(x0) {
    const cols = ['#47302A', '#E8935D', '#F6B880', '#FFD29F', '#FFE0BA', '#FFE0BA', '#FFD29F', '#FFD29F', '#F6B880', '#E8935D', '#47302A'];
    for (let y = 8; y <= 172; y++) {
      const cut = y < 12 ? 12 - y : y > 168 ? y - 168 : 0;
      for (let i = 0; i < 22; i++) { if (i < cut + 1 && cut > 0 || i > 21 - cut && cut > 0) continue; P(x0 + i, y, y === 8 || y === 172 ? C.ink : cols[Math.min(10, Math.round(i / 21 * 10))]); }
    }
    R(x0 + 1, 12, 20, 2, '#C77C50'); R(x0 + 1, 166, 20, 2, '#C77C50'); R(x0 + 2, 14, 18, 1, C.ink); R(x0 + 2, 165, 18, 1, C.ink);
  }
  function seaMask() {
    const m = new Uint8Array(W * H), rr = 14, x0 = 36, x1 = 284, y0 = 28, y1 = 152;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const cx = Math.min(Math.max(x, x0 + rr), x1 - rr), cy = Math.min(Math.max(y, y0 + rr), y1 - rr);
      if (Math.hypot(x - cx, y - cy) <= rr + (hash(x >> 1, y >> 1) - 0.5) * 3) m[y * W + x] = 1;
    }
    return m;
  }
  function peak(x, y, h) { for (let k = 0; k < h; k++) { R(x - k, y + k, k + 1, 1, k < h * 0.35 ? C.ws : K.sandB); R(x + 1, y + k, k, 1, k < h * 0.35 ? C.sl : '#A8683F'); } P(x, y, C.ink); }
  function palmT(x, y) { R(x, y, 1, 6, C.ink); [[-3, -1], [3, -1], [-2, -3], [2, -3], [0, -4]].forEach(p => { R(x + p[0], y + p[1], 2, 1, K.gC); P(x + p[0] + (p[0] < 0 ? 0 : 1), y + p[1] + 1, K.gB); }); R(x - 1, y - 1, 3, 2, K.gB); }

  function build() {
    const c = X.mk(), g = c.getContext('2d'); X.use(g); arcs = [];
    R(0, 0, W, H, C.page); parchment(); roll(4); roll(294);
    const sm = seaMask(), sl = X.layers(sm, 4);
    /* terra: máscara pelos polígonos */
    const tmp = X.mk(), tc = tmp.getContext('2d'), L = O.data.land;
    const poly = (pts, id) => { tc.fillStyle = 'rgb(' + id + ',0,0)'; tc.beginPath(); pts.forEach((p, i) => { const q = X.proj(p[0], p[1]); if (i) tc.lineTo(q[0], q[1]); else tc.moveTo(q[0], q[1]); }); tc.closePath(); tc.fill(); };
    poly(L.aus, 1); poly(L.tas, 1); poly(L.nzN, 2); poly(L.nzS, 2); poly(L.ng, 4); poly(L.nc, 3);
    L.isl.forEach(o => { const q = X.proj(o.c[0], o.c[1]); tc.fillStyle = tc.strokeStyle = 'rgb(' + o.t + ',0,0)'; tc.beginPath(); if (o.t === 5) { tc.lineWidth = 2; tc.arc(q[0], q[1], o.r * 0.8, 0, 7); tc.stroke(); } else { tc.arc(q[0], q[1], o.r * 1.35, 0, 7); tc.fill(); } });
    const im = tc.getImageData(0, 0, W, H).data, type = new Uint8Array(W * H), land = new Uint8Array(W * H), water = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) { if (im[i * 4 + 3] > 127) { land[i] = 1; const r = Math.round(im[i * 4]); type[i] = r >= 1 && r <= 5 ? r : 3; } else if (sm[i]) water[i] = 1; }
    const ld = X.layers(land, 6), wd = X.layers(water, 3);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, n = hash(x, y);
      if (land[i]) {
        const t = type[i], d = ld[i], b = Math.sin(x / 6) + Math.sin(y / 5 + x / 9); let col;
        if (d === 1) col = C.ink; else if (d === 2) col = K.rim;
        else if (t === 5) col = n < 0.3 ? K.gA : K.rim;
        else if (t === 1) col = d <= 3 && (x + y) % 2 ? K.gA : b > 1 ? K.sandB : n < 0.18 ? K.sandB : K.sandA;
        else col = b > 0.9 ? K.gB : (x + y) % 2 && n < 0.5 ? K.gB : n < 0.15 ? K.gC : K.gA;
        P(x, y, col);
      } else if (sm[i]) {
        const d = sl[i]; let col = d === 1 ? K.foam : d === 2 ? ((x + y) % 2 ? K.foam : K.foam2) : d === 3 ? K.foam2 : n < 0.07 ? K.seaB : K.seaA;
        if (wd[i] >= 3 && n < 0.007 && y > 34 && y < 146 && x > 44 && x < 276) arcs.push([x, y, arcs.length]);
        if (wd[i] === 1 && d > 3) col = K.foam2; P(x, y, col);
      }
    }
    /* detalhes: montanhas, pedra vermelha (Uluru), palmeiras */
    [[169.8, -43.6, 6], [170.4, -43.9, 5], [169.2, -44.5, 5], [141, -5, 5], [144, -6, 6], [147, -35, 3], [149.5, -29.5, 3]].forEach(p => { const q = X.proj(p[0], p[1]); peak(Math.round(q[0]), Math.round(q[1]) - 3, p[2]); });
    const u = X.proj(131, -25.3); R(u[0] - 4, u[1] - 2, 9, 4, '#B8603B'); R(u[0] - 3, u[1] - 3, 7, 1, '#B8603B'); R(u[0] - 3, u[1] - 2, 3, 1, '#D98150');
    O.data.territories.forEach(t => { const q = X.proj(t.lon, t.lat); if (t.id !== 'aus' && t.id !== 'mhl') palmT(Math.round(q[0]) + 6, Math.round(q[1]) - 7); });
    /* rota tracejada */
    const pts = ROUTE.map(id => { const t = O.data.territories.find(z => z.id === id); return X.proj(t.lon, t.lat); }); let dash = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, sg = k % 2 ? 1 : -1;
      const cx = mx - dy / len * len * 0.16 * sg, cy = my + dx / len * len * 0.16 * sg, n = Math.ceil(len * 1.4);
      for (let i = 0; i <= n; i++) { const s = i / n, x = (1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * cx + s * s * b[0], y = (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * cy + s * s * b[1]; if (dash++ % 5 < 3) P(Math.round(x), Math.round(y), K.path); }
    }
    /* bússola */
    const cx = 54, cy = 134; disc(cx, cy, 10, C.ink); disc(cx, cy, 9, C.pa);
    line(cx, cy - 15, cx, cy + 15, C.ink, 1); line(cx - 15, cy, cx + 15, cy, C.ink, 1); line(cx, cy - 9, cx, cy - 1, '#D7263D', 2); disc(cx, cy, 1, C.ink);
    X.text('N', cx - 2, cy - 25, 1, C.ink);
    base = c;
  }
  function ship(t) {
    const b = Math.round(Math.sin(t / 10)), x = 236, y = 134 + b;
    R(x - 2, y + 6, 26, 2, '#6F9FB0'); R(x, y, 24, 5, C.ink); R(x + 1, y + 1, 22, 3, '#8A5532'); R(x + 2, y + 1, 20, 1, '#B87A4B'); R(x - 3, y - 3, 5, 3, C.ink); R(x - 2, y - 2, 3, 2, '#8A5532');
    R(x + 11, y - 17, 2, 17, C.ink); R(x + 12, y - 17, 1, 17, '#8A5532');
    const f = Math.round(Math.sin(t / 3)); R(x + 13, y - 20, 12, 8, C.ink); R(x + 14 + f, y - 19, 10, 6, '#23394D'); R(x + 17 + f, y - 18, 4, 3, C.ws); P(x + 18 + f, y - 18, C.ink); P(x + 20 + f, y - 18, C.ink); R(x + 18 + f, y - 15, 2, 1, C.ws);
    R(x + 7, y - 12, 8, 6, C.ws); R(x + 7, y - 12, 8, 1, '#E8E1CF');
  }
  function draw(g, t) {
    if (!base) build();
    g.imageSmoothingEnabled = false; g.drawImage(base, 0, 0); X.use(g);
    arcs.forEach(a => { const y = a[1] + (((t >> 2) + a[2]) % 2); P(a[0], y + 1, K.arc); R(a[0] + 1, y, 2, 1, K.arc); P(a[0] + 3, y + 1, K.arc); });
    ship(t);
  }
  O.treasure = { base: () => { if (!base) build(); return base; }, draw };
})(window.OCEANIA = window.OCEANIA || {});
