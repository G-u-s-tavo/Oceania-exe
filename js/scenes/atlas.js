/* Atlas interativo: mapa em pixel art, pinos acessíveis, câmera (zoom e arrasto) e ficha territorial. */
(function (O) {
  'use strict';
  const T = () => O.data.territories;
  const $ = s => document.querySelector(s);
  let scroll, map, pins, sheet, cv, g, mapC, mw = 0, mh = 0, zmin = 1, sel = null, drag = null, built = false, tick = 0, timer = 0;
  const V = { z: 1, cx: 0.5, cy: 0.5 };
  const XSVG = '<svg viewBox="0 0 8 8" aria-hidden="true">' + Array.from({ length: 8 }, (_, r) => '<rect x="' + r + '" y="' + r + '" width="2" height="1"/><rect x="' + (6 - r) + '" y="' + r + '" width="2" height="1"/>').join('') + '</svg>';

  function inPoly(p, x, y) {
    let r = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
    return r;
  }
  function hit(px, py) {
    let best = null, bd = 1e9;
    T().forEach(t => { const q = O.pixel.proj(t.lon, t.lat), d = Math.hypot(q[0] - px, q[1] - py); if (d < bd) { bd = d; best = t; } });
    if (bd < 9) return best;
    const ll = O.pixel.unproj(px, py);
    return T().find(t => t.hit && t.hit.some(k => inPoly(O.data.land[k], ll[0], ll[1]))) || null;
  }

  function layout() {
    const W = scroll.clientWidth, H = scroll.clientHeight; if (!W || !H) return;
    mw = Math.min(W, H * 16 / 9); mh = mw * 9 / 16;
    map.style.width = mw + 'px'; map.style.height = mh + 'px';
    zmin = Math.max(1, Math.min(2.5, W / mw, H / mh, Math.max(W / mw, H / mh)));
    apply(true);
  }
  function apply(instant) {
    const W = scroll.clientWidth, H = scroll.clientHeight;
    V.z = Math.max(zmin, Math.min(4, V.z));
    const sw = mw * V.z, sh = mh * V.z;
    let tx = W / 2 - V.cx * sw, ty = H / 2 - V.cy * sh;
    tx = sw <= W ? (W - sw) / 2 : Math.min(0, Math.max(W - sw, tx));
    ty = sh <= H ? (H - sh) / 2 : Math.min(0, Math.max(H - sh, ty));
    V.cx = (W / 2 - tx) / sw; V.cy = (H / 2 - ty) / sh;
    map.style.transition = instant || O.ui.calm() ? 'none' : 'transform 1s cubic-bezier(.65,0,.2,1)';
    map.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + V.z + ')';
    map.style.setProperty('--z', V.z); map.classList.toggle('zoomed', V.z >= 2);
  }

  function draw() { O.treasure.draw(g, tick); }

  function build() {
    scroll = $('#map-scroll'); map = $('#map'); pins = $('#pins'); sheet = $('#sheet'); cv = $('#cv-atlas');
    g = cv.getContext('2d'); g.imageSmoothingEnabled = false; mapC = O.treasure.base(); draw();
    [['Micronésia', 158, 12], ['Melanésia', 150, -3.2], ['Polinésia', 199, -3]].forEach(r => {
      const q = O.pixel.proj(r[1], r[2]), e = document.createElement('span');
      e.className = 'reg'; e.setAttribute('aria-hidden', 'true'); e.textContent = r[0];
      e.style.left = q[0] / 320 * 100 + '%'; e.style.top = q[1] / 180 * 100 + '%'; pins.appendChild(e);
    });
    T().forEach(t => {
      const q = O.pixel.proj(t.lon, t.lat), b = document.createElement('button');
      b.className = 'pin s-' + t.side; b.dataset.id = t.id; b.title = t.nome;
      b.style.left = q[0] / 320 * 100 + '%'; b.style.top = q[1] / 180 * 100 + '%';
      b.innerHTML = '<i aria-hidden="true">' + XSVG + '</i><b>' + t.curto + '</b>';
      b.addEventListener('click', () => open(t.id));
      pins.appendChild(b);
    });
    scroll.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, moved: false }; });
    scroll.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 6) { drag.moved = true; scroll.setPointerCapture(e.pointerId); scroll.classList.add('grab'); }
      if (drag.moved) { V.cx = drag.cx - dx / (mw * V.z); V.cy = drag.cy - dy / (mh * V.z); apply(true); }
    });
    scroll.addEventListener('pointerup', e => {
      const d = drag; drag = null; scroll.classList.remove('grab');
      if (!d || d.moved || e.target.closest('.pin')) return;
      const r = map.getBoundingClientRect(), t = hit((e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.height * 180);
      if (t) open(t.id);
    });
    scroll.addEventListener('pointercancel', () => { drag = null; scroll.classList.remove('grab'); });
    $('#a-zin').onclick = () => { V.z *= 1.5; apply(); };
    $('#a-zout').onclick = () => { V.z /= 1.5; apply(); };
    $('#a-all').onclick = home;
    new ResizeObserver(layout).observe(scroll);
    built = true;
  }

  function refresh() {
    if (!built) return;
    const s = O.save.get(), n = T().length;
    if (s.done.length >= n && O.save.badge('tesouro')) O.ui.live('Selo Tesouro das Vozes conquistado.');
    $('#a-prog').textContent = s.visited.length + '/' + n + ' territórios · ' + s.score + ' pts · ' + O.save.starsTotal() + '★';
    pins.querySelectorAll('.pin').forEach(b => {
      const t = T().find(x => x.id === b.dataset.id), v = s.visited.includes(t.id), d = s.done.includes(t.id);
      b.classList.toggle('d', d); b.classList.toggle('v', v && !d); b.classList.toggle('on', t.id === sel);
      b.setAttribute('aria-label', t.nome + ', ' + t.reg + (d ? ', minijogo concluído, ' + ((s.best[t.id] || {}).stars || 0) + ' de 3 estrelas' : v ? ', visitado' : ', ainda não visitado'));
    });
  }

  function intro() {
    const s = O.save.get();
    sel = null;
    sheet.classList.remove('min');
    sheet.innerHTML = '<div class="sh-h"><h3>Mapa geral</h3><span class="chip">Oceania</span></div><div class="sh-b">' +
      '<p>A Oceania não é uma unidade cultural: reúne povos, línguas e trajetórias distintas. Toque ou clique em um X do mapa (ou use a tecla Tab para percorrer as marcas) para abrir a ficha e o minijogo do território.</p>' +
      '<p>Territórios visitados: <b>' + s.visited.length + ' de ' + T().length + '</b>. Cada visita desbloqueia uma descoberta no Caderno de campo, e cada minijogo concluído deixa o X verde. Siga a linha tracejada para uma boa ordem de viagem.</p>' +
      '<p class="soon">Arraste o mapa para se deslocar; use Aproximar e Afastar para mudar o zoom.</p></div>';
    refresh();
  }

  function home() { V.z = zmin; V.cx = 0.5; V.cy = 0.5; apply(); intro(); }

  function open(id) {
    const t = T().find(x => x.id === id), idx = T().indexOf(t), q = O.pixel.proj(t.lon, t.lat);
    sel = id; scroll.classList.add('zoom'); setTimeout(() => scroll.classList.remove('zoom'), 900); V.z = Math.max(zmin, t.z); V.cx = q[0] / 320; V.cy = q[1] / 180; apply();
    const fresh = O.save.visit(id, t.nome); O.save.find('t-' + id);
    const s = O.save.get(); let msg = '';
    if (fresh) msg = 'Descoberta desbloqueada: ' + t.find.t + '.';
    if (s.visited.length >= 5 && O.save.badge('navegante')) msg += ' Selo Navegante conquistado.';
    if (s.visited.length >= T().length && O.save.badge('cartografo')) { msg += ' Selo Cartógrafo conquistado: você visitou todos os territórios!'; O.save.score(0); }
    const sec = Object.keys(O.data.secoes).filter(k => t.f[k]).map(k => '<dt>' + O.data.secoes[k] + '</dt><dd>' + t.f[k] + '</dd>').join('');
    sheet.classList.remove('min');
    sheet.innerHTML = '<div class="sh-h"><h3>' + t.nome + '</h3><span class="chip">' + t.reg + '</span><button class="btn sm sh-tog" id="sh-tog" aria-expanded="true">Recolher</button></div>' +
      '<div class="sh-b"><canvas id="sh-cv" width="128" height="72" role="img" aria-label="Detalhe ampliado do mapa em pixel art na região de ' + t.nome + '"></canvas>' +
      '<dl>' + sec + '</dl><p class="src">Fontes no relatório: ' + t.src.join(', ') + ' (veja o Arquivo cultural)</p>' +
      '<div class="found"><b>Descoberta: ' + t.find.t + '</b><p>' + t.find.x + '</p></div>' +
      '<div class="acts">' + ((O.games && O.games[id]) || []).map((x, i) => '<button class="btn" data-g="' + i + '">' + x.label + '</button>').join('') + '<button class="btn sm" data-a="prev">‹ Anterior</button><button class="btn sm" data-a="next">Próximo ›</button><button class="btn sm" data-a="all">Mapa geral</button></div>' +
      '<p class="soon">' + (O.save.get().done.includes(id) ? 'Minijogo concluído neste território' + (O.save.get().best[id] ? ': recorde de ' + O.save.get().best[id].score + ' pontos, ' + O.rules.label(O.save.get().best[id].stars) + '.' : '.') : 'Cada X do mapa guarda um minijogo.') + '</p></div>';
    const w = t.win || 64, h = w * 9 / 16, c = sheet.querySelector('#sh-cv').getContext('2d');
    c.imageSmoothingEnabled = false;
    c.drawImage(mapC, Math.max(0, Math.min(320 - w, q[0] - w / 2)), Math.max(0, Math.min(180 - h, q[1] - h / 2)), w, h, 0, 0, 128, 72);
    sheet.querySelector('#sh-tog').onclick = e => { const m = sheet.classList.toggle('min'); e.target.textContent = m ? 'Expandir' : 'Recolher'; e.target.setAttribute('aria-expanded', String(!m)); };
    sheet.querySelectorAll('[data-g]').forEach(b => b.onclick = () => O.games[id][+b.dataset.g].open());
    sheet.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a, n = T().length;
      if (a === 'lm') O.langMatch.open(); else if (a === 'all') home();
      else open(T()[(idx + (a === 'next' ? 1 : n - 1)) % n].id);
    });
    refresh(); if (msg) O.ui.live(msg.trim());
    sheet.scrollTop = 0;
  }

  function show() {
    if (!built) build();
    clearInterval(timer);
    requestAnimationFrame(() => { layout(); intro(); });
    if (!O.ui.calm()) timer = setInterval(() => { tick++; draw(); }, 120);
  }
  const hide = () => clearInterval(timer);

  O.atlas = { show, hide, refresh, open };
})(window.OCEANIA = window.OCEANIA || {});
