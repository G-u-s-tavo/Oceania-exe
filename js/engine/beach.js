/* Tela inicial: praia em pixel art. (Nuvens passam abaixo do título para não 'fechar' as letras.) Guarda-sol e espreguiçadeira ficam na areia; vento mexe guarda-sol, palmeira e nuvens; a água ondula (sem elementos dentro do mar). */
(function (O) {
  'use strict';
  const X = O.pixel, C = X.C, W = X.W, H = X.H, hash = X.hash, R = X.R, P = X.P, disc = X.disc, line = X.line;
  const shore = x => Math.round(128 + 5 * Math.sin(x / 40 + 0.6) + 2 * Math.sin(x / 15));
  const sky = ['#86A6DC', '#93ABD9', '#A3BCE3', '#B4CCE8', '#C7DDEC', '#D9EDEE'];
  const sea = ['#7B9DD6', '#86A7DB', '#92B4DE', '#9FC4E0', '#99DCCF', '#99E2D0'], edges = [76, 86, 96, 104, 112, 120, 134];
  const waves = Array.from({ length: 70 }, (_, i) => ({ x: hash(i, 3) * W, y: 79 + Math.floor(hash(i, 4) * 50), l: 4 + Math.floor(hash(i, 5) * 8), s: 0.15 + hash(i, 6) * 0.35 }));
  const layer = fn => { const c = X.mk(); X.use(c.getContext('2d')); fn(); return c; };
  const wind = t => 0.55 + 0.45 * Math.sin(t / 22); /* rajada: 0.1 a 1 */
  let L = null;

  function cloud(x, y, s) {
    [[0, 0, 6], [8, 2, 5], [-8, 3, 4], [15, 4, 3]].forEach(p => disc(x + p[0] * s, y + p[1] * s + 1, Math.round(p[2] * s), C.sl));
    [[0, 0, 6], [8, 2, 5], [-8, 3, 4], [15, 4, 3]].forEach(p => disc(x + p[0] * s, y + p[1] * s, Math.round(p[2] * s), C.ws));
  }

  function build() {
    const skyC = layer(() => {
      sky.forEach((s, i) => X.R(0, i * 13, W, 13, s));
      for (let i = 1; i < 6; i++) for (let x = i % 2; x < W; x += 2) P(x, i * 13, sky[i - 1]);
      disc(278, 30, 13, '#F7F3B8'); disc(278, 30, 10, C.lc);
      for (let a = 0; a < 8; a++) { const r = a * Math.PI / 4; line(278 + Math.cos(r) * 17, 30 + Math.sin(r) * 17, 278 + Math.cos(r) * 23, 30 + Math.sin(r) * 23, C.lc, 2); }
      const hz = 76, cx = 150; /* ilha vulcânica no horizonte */
      for (let x = cx - 58; x < cx + 58; x++) {
        const u = Math.abs(x - cx) / 58, h = Math.round(36 * Math.pow(1 - u, 1.25) + hash(x, 1) * 2) + 3;
        for (let y = hz - h; y < hz; y++) { const d = y - (hz - h); P(x, y, d < 2 ? C.plDD : d < h * 0.45 ? ((x + y) % 2 ? C.plDD : C.plD) : d < h * 0.8 ? C.plD : C.pl); }
        R(x, hz, 1, 2, C.sand);
      }
      R(cx - 2, 40, 6, 2, C.rock);
    });
    const sandC = layer(() => {
      for (let x = 0; x < W; x++) { const s = shore(x);
        for (let y = s; y < H; y++) { const d = y - s, n = hash(x, y);
          let col = d < 2 ? C.wet : d < 4 ? (n < 0.5 ? C.wet : C.sandD) : n < 0.06 ? C.sandD : n < 0.1 ? C.ws : C.sand;
          if (d > 10 && (x + y) % 4 === 0 && n < 0.4) col = C.sandD; P(x, y, col); } }
      /* mesa-toco e coco com bebida, ao lado do pé da espreguiçadeira, como se fosse servido */
      const tx = 66;
      R(96 + tx, 152, 16, 14, C.wood); R(95 + tx, 150, 18, 3, '#D9A06A'); R(99 + tx, 156, 10, 1, C.woodD); R(99 + tx, 160, 10, 1, C.woodD); R(96 + tx, 164, 16, 2, C.woodD);
      disc(104 + tx, 146, 7, C.dr); disc(104 + tx, 146, 6, C.woodD); disc(104 + tx, 145, 5, C.wood); disc(104 + tx, 141, 3, C.cs); disc(104 + tx, 141, 2, C.lc);
      line(106 + tx, 141, 110 + tx, 129, C.rr, 1); R(107 + tx, 126, 9, 2, C.cs); R(109 + tx, 124, 5, 2, C.cs); line(111 + tx, 129, 108 + tx, 140, C.dr);
    });
    const frontC = layer(() => {
      /* grama baixa; as hibiscos crescem DENTRO dela, com haste e folhas */
      const grass = (x0, x1, base, hmax) => { for (let x = x0; x < x1; x += 2) { const h = 3 + Math.floor(hash(x, 7) * hmax); R(x, base - h, 2, h, hash(x, 8) < 0.4 ? C.plD : hash(x, 9) < 0.5 ? C.pl : C.plDD); } };
      const hib = (x, y) => { [[0, -3], [3, -1], [2, 3], [-2, 3], [-3, -1]].forEach(p => { disc(x + p[0], y + p[1], 2, C.rr); P(x + p[0], y + p[1] + 1, C.rrD); }); disc(x, y, 1, C.lc); };
      const bush = (x, h, y) => { /* haste + duas folhas + flor no topo */
        R(x, 180 - h, 2, h, C.plDD);
        [[-1, 0.45], [1, 0.7]].forEach(l => { const ly = 180 - h * l[1]; line(x + 1, ly, x + 1 + l[0] * 6, ly - 4, C.plD, 2); line(x + 1 + l[0] * 6, ly - 4, x + 1 + l[0] * 9, ly - 3, C.pl, 2); });
        hib(x + 1, 180 - h - 2); };
      grass(0, 320, 180, 3); grass(0, 82, 180, 5);
      bush(8, 17, 0); bush(17, 12, 0); bush(41, 13, 0); bush(55, 19, 0); bush(68, 11, 0);
      grass(0, 82, 180, 4);
    });
    const logoC = layer(() => {
      const t1 = 'OCEANIA', t2 = '.EXE', k = 3, A = 7, x = 10, y = 8, x2 = x + X.tw(t1, k, A) + 4;
      const draw = (dx, dy, col) => { X.text(t1, x + dx, y + dy, k, col, A); X.text(t2, x2 + dx, y + dy, k, col, A); };
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= k + 3; dy++) draw(dx, dy, C.dr);
      X.text(t1, x, y + 3, k, C.rr, A); X.text(t2, x2, y + 3, k, C.rr, A);
      X.text(t1, x, y, k, C.ws, A); X.text(t2, x2, y, k, C.lc, A);
      const s = 'ATLAS DAS VOZES', w = X.tw(s, 1, 7) + 14, sy = 41;
      R(x + 2, sy, w, 15, C.dr); R(x + 3, sy + 1, w - 2, 13, C.woodD); R(x + 3, sy + 1, w - 2, 2, C.wood); R(x + 3, sy + 12, w - 2, 2, '#6B3F22');
      X.text(s, x + 10, sy + 4, 1, C.ws, 7);
    });
    return { skyC, sandC, frontC, logoC };
  }

  function sea_(t, g) {
    for (let i = 0; i < 6; i++) R(0, edges[i], W, edges[i + 1] - edges[i], sea[i]);
    waves.forEach((w, i) => { const x = (w.x + t * w.s) % (W + 20) - 10, y = w.y + (((t >> 2) + i) % 2);
      R(x, y, w.l, 1, y < 96 ? '#A6C0E6' : y < 111 ? '#C2E2EA' : '#E3F7F1'); if (w.l > 7) R(x + 2, y + 1, w.l - 4, 1, y < 96 ? '#8FB0DD' : '#A9D6D6'); });
    for (let k = 0; k < 26; k++) { const y = 79 + Math.floor(hash(k, 21) * 38); if (((t >> 1) + k) % 5 < 2) R(268 + (hash(k, 22) - 0.5) * (10 + (y - 78) * 0.5), y, 2, 1, '#F7F3B8'); } /* brilho do sol na água */
  }
  function boat(x, y, t) {
    const b = Math.round(Math.sin(t / 9));
    R(x, y + b, 11, 3, C.dr); R(x + 1, y + b, 9, 2, C.woodD); R(x + 6, y - 14 + b, 1, 14, C.dr);
    for (let k = 0; k < 11; k++) R(x + 7, y - 13 + k + b, Math.max(1, 6 - (k >> 1)), 1, C.ws);
    R(x + 6, y - 15 + b, 2, 1, C.rr);
  }

  function frond(cx, cy, deg, len, t, i) {
    const g = wind(t), a = (deg + Math.sin(t / 5 + i * 0.9) * 6 * g + 4 * g) * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
    for (let n = 1; n <= len; n++) {
      const q = n / len, x = cx + dx * n, y = cy + dy * n + q * q * len * 0.6;
      R(x, y, 2, 2, q < 0.5 ? C.plD : C.pl);
      if (n % 2 === 0) { const l = Math.round(2 + 4 * Math.sin(q * Math.PI)); line(x, y, x - dy * l, y + dx * l, C.plD); line(x, y, x + dy * l, y - dx * l, C.pl); }
    }
  }
  function palm(t) {
    const sx = Math.round(wind(t) * 2 + Math.sin(t / 7) * 0.6);
    for (let i = 0; i <= 60; i++) { const q = i / 60, x = 30 + 14 * q - 8 * Math.sin(Math.PI * q) + sx * q * q, y = 178 - 94 * q, w = Math.round(6 - 2.5 * q);
      R(x - w / 2, y, w, 2, (i >> 1) % 2 ? C.woodD : C.wood); R(x + w / 2 - 1, y, 1, 2, C.woodD); }
    const tx = 44 + sx, ty = 84;
    disc(tx - 1, ty + 3, 2, C.woodD); disc(tx + 4, ty + 4, 2, C.wood);
    [[190, 30], [215, 34], [240, 28], [300, 28], [325, 32], [350, 30], [10, 28], [170, 24]].forEach((f, i) => frond(tx, ty - 2, f[0], f[1], t, i));
  }
  /* Guarda-sol e espreguiçadeira ficam NA AREIA, com sombra no chão. */
  const GY = 170; /* linha do chão onde os pés tocam a areia */
  function shade(cx, cy, rx, ry) { /* sombra pontilhada na areia */
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1 && (x + y) % 2 === 0) P(cx + x, cy + y, C.sandD);
  }
  function umbrella(t) {
    const g = wind(t), lean = Math.round(g * 2 + Math.sin(t / 6) * 0.8), bx = 96, by = GY + 1, cx = bx + lean, cy = 130;
    shade(bx + 8, GY + 3, 26, 3);
    line(bx - 1, by - 3, cx - 1, cy, C.dr, 4); line(bx, by, cx, cy, C.woodD, 2); /* mastro com contorno */
    R(bx - 3, by - 1, 7, 3, C.sandD); R(bx - 2, by - 2, 5, 1, C.sand); /* montinho de areia na base */
    const inside = (x, y) => y <= 0 && (x / 27) * (x / 27) + (y / 14) * (y / 14) <= 1;
    for (let y = -14; y <= 0; y++) for (let x = -27; x <= 27; x++) {
      if (!inside(x, y)) continue;
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1), idx = Math.floor(Math.atan2(-y, x) / (Math.PI / 9));
      P(cx + x, cy + y, edge ? C.dr : idx % 2 ? C.ws : C.rr);
    }
    for (let x = -27; x <= 27; x++) R(cx + x, cy, 1, (x + 27) % 7 < 4 ? 2 + (((x >> 2) + (t >> 1)) % 2 && g > 0.4 ? 1 : 0) : 1, C.dr);
    R(cx - 1, cy - 16, 3, 3, C.dr); /* ponteira */
  }
  function chair() {
    /* espreguiçadeira de perfil: o quadro de madeira sustenta o tecido; as pernas nascem do trilho */
    const ox = 102, oy = GY, D = C.dr, F = C.woodD;
    const L = (x0, y0, x1, y1, w, c) => line(ox + x0 - (w >> 1), oy + y0 - (w >> 1), ox + x1 - (w >> 1), oy + y1 - (w >> 1), c, w);
    shade(ox + 28, oy + 2, 32, 3);
    const frame = [[14, -7, 52, -7], [17, -7, 14, 0], [49, -7, 52, 0], [8, -17, 24, -7]];
    frame.forEach(f => L(f[0], f[1], f[2], f[3], 4, D));
    frame.forEach(f => L(f[0], f[1], f[2], f[3], 2, F));
    const seg = [[[16, -13, 52, -13], 9], [[16, -13, 4, -27], 9]]; /* assento, encosto */
    const dark = (x0, y0, x1, y1) => L(x0, y0, x1, y1, 9, D);
    dark(16, -13, 52, -13); dark(16, -13, 4, -27); L(4, -27, 1, -31, 9, D);
    const stripes = (x0, y0, x1, y1, n, first) => { for (let k = 0; k < n; k++) { const a = k / n, b = (k + 1) / n;
      L(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, 7, (k + first) % 2 ? C.ws : C.bm); } };
    stripes(16, -13, 52, -13, 9, 0);
    stripes(16, -13, 4, -27, 4, 1);
    L(4, -27, 1, -31, 7, C.sl); L(3, -29, 1, -31, 3, C.ws); /* almofada */
  }
  function foam(t) {
    for (let x = 0; x < W; x++) {
      const sy = shore(x), f1 = sy - 2 - Math.round(1.5 + 1.5 * Math.sin(t / 28 + x / 19));
      R(x, f1, 1, sy - f1, hash(x >> 1, 9) > 0.3 ? C.ws : '#DDF4EE');
      const y2 = sy - 9 - Math.round(2 * Math.sin(t / 34 + x / 23 + 2));
      if (((x >> 3) + (t >> 5)) % 3 !== 0) { P(x, y2, C.ws); P(x, y2 + 1, '#C9EEE6'); }
    }
  }
  function streaks(t) { /* linhas de vento cruzando a cena */
    const g = wind(t); if (g < 0.35) return;
    for (let i = 0; i < 6; i++) { const x = ((i * 71 + t * 3.4) % (W + 60)) - 30, y = 14 + ((i * 29) % 52), l = 8 + (i % 3) * 5;
      R(x, y, l, 1, 'rgba(250,246,237,.8)'); R(x + l, y - 1, 3, 1, 'rgba(250,246,237,.8)'); R(x + l + 2, y - 2, 2, 1, 'rgba(250,246,237,.8)'); }
  }

  function draw(g, t) {
    if (!L) L = build();
    X.use(g);
    g.drawImage(L.skyC, 0, 0);
    [[40, 66, 1, 0.12], [150, 60, 1.1, 0.08], [230, 68, 0.9, 0.1], [300, 52, 0.8, 0.14]].forEach(c => cloud(((c[0] + t * c[3] * 3 + 40) % (W + 80)) - 40, c[1], c[2]));
    sea_(t, g); boat(100 + ((t * 0.06) % 240), 90, t);
    foam(t);
    g.drawImage(L.sandC, 0, 0); X.use(g); chair(); umbrella(t); palm(t);
    g.drawImage(L.frontC, 0, 0); X.use(g); streaks(t);
    g.drawImage(L.logoC, 0, 0);
  }
  O.beach = { draw };
})(window.OCEANIA = window.OCEANIA || {});
