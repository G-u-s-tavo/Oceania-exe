/* Motor de minijogos: um jogo por território, montado a partir de O.data.games (etapas order, pairs, pick e sand). */
(function (O) {
  'use strict';
  const sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  O.games = O.games || {};
  const size = s => s.type === 'order' ? s.items.length : s.type === 'pairs' ? s.pairs.length : s.type === 'pick' ? s.q.length : s.p.length;

  function run(id) {
    const G = O.data.games[id], T = O.data.territories.find(t => t.id === id), box = document.createElement('div');
    let si = 0, score = 0, tries = 0, timer = 0, completedTasks = 0;
    const totalTasks = Number.isInteger(G.scoreTasks) ? G.scoreTasks : G.stages.reduce((a, s) => a + size(s), 0);
    const max = Number.isFinite(G.maxScore) ? G.maxScore : totalTasks * 100;
    const starCount = Number.isInteger(G.starCount) ? G.starCount : 3;
    const say = m => { const fb = box.querySelector('.fb'); if (fb) fb.textContent = m; };
    const gain = () => {
      const before = Math.round(completedTasks * max / totalTasks);
      completedTasks++;
      const after = Math.round(completedTasks * max / totalTasks);
      const fullGain = after - before;
      const g = tries ? Math.floor(fullGain / 2) : fullGain;
      tries = 0; score += g;
      const scoreEl = box.querySelector('#sc'); if (scoreEl) scoreEl.textContent = score;
      const progressEl = box.querySelector('#task-progress');
      if (progressEl) progressEl.textContent = 'Perguntas respondidas: ' + completedTasks + ' de ' + totalTasks;
      return g;
    };
    const bad = b => { tries++; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); };
    const frame = (s, body, hint) => {
      clearInterval(timer);
      const heading = s.type === 'pick'
        ? esc(s.title)
        : 'Etapa ' + (si + 1) + ' de ' + G.stages.length + ' — ' + esc(s.title);
      box.innerHTML = '<p class="lm-h">' + heading + '</p><p>' + esc(s.help) + '</p>' +
        '<p class="chip" id="task-progress">Perguntas respondidas: ' + completedTasks + ' de ' + totalTasks + '</p>' + body +
        '<p class="fb" role="status" aria-live="polite">' + hint + '</p><p class="chip">Pontos: <span id="sc">' + score + '</span></p><div class="acts"></div>';
    };
    const more = (label, fn) => { const a = box.querySelector('.acts'); a.innerHTML = '<button class="btn">' + label + '</button>'; a.firstChild.onclick = fn; a.firstChild.focus(); };
    const endStage = () => { const last = si === G.stages.length - 1; more(last ? 'Ver resultado' : 'Próxima etapa', () => { if (last) fin(); else { si++; go(); } }); };
    const list = (items, cls) => '<div class="col-list">' + items.map((t, i) => '<button class="card' + (cls || '') + '" data-i="' + i + '">' + esc(t) + '</button>').join('') + '</div>';

    const kinds = {
      order(s) {
        const idx = sh(s.items.map((_, i) => i)); let n = 0;
        frame(s, '<div class="col-list ord">' + idx.map(i => '<button class="card" data-i="' + i + '">' + esc(s.items[i].t) + '</button>').join('') + '</div>', 'Clique primeiro no que vem antes.');
        box.onclick = e => { const b = e.target.closest('button.card'); if (!b || b.disabled) return; const i = +b.dataset.i;
          if (i !== n) { bad(b); say('Ainda não. Pense no que vem antes e tente outro.'); return; }
          b.classList.add('ok'); b.disabled = true; b.textContent = (n + 1) + '. ' + s.items[i].t; say('Correto! ' + s.items[i].x); if (++n === s.items.length) endStage(); };
      },
      pairs(s) {
        const idx = s.pairs.map((_, i) => i), right = sh(idx.slice()); let sel = null, n = 0;
        frame(s, '<div class="lm-grid"><div class="lm-col">' + idx.map(i => '<button class="card" data-l="' + i + '" aria-pressed="false">' + esc(s.pairs[i][0]) + '</button>').join('') + '</div><div class="lm-col">' + right.map(i => '<button class="card alt" data-r="' + i + '">' + esc(s.pairs[i][1]) + '</button>').join('') + '</div></div>', 'Escolha um item à esquerda e depois o par à direita.');
        box.onclick = e => { const b = e.target.closest('button.card'); if (!b || b.disabled) return;
          if (b.dataset.l !== undefined) { sel = +b.dataset.l; box.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); say('Escolhido: ' + s.pairs[sel][0] + '. Agora escolha o par.'); return; }
          if (sel === null) { say('Escolha primeiro um item na coluna da esquerda.'); return; }
          if (+b.dataset.r !== sel) { bad(b); say('Ainda não: esse par não combina. Tente outro (a segunda tentativa vale 50 pontos).'); return; }
          const g = gain(); [box.querySelector('[data-l="' + sel + '"]'), b].forEach(x => { x.classList.add('ok'); x.disabled = true; }); say('Correto! +' + g + ' pontos. ' + s.pairs[sel][2]); sel = null; if (++n === s.pairs.length) endStage(); };
      },
      pick(s) {
        let q = 0;
        const show = () => { const Q = s.q[q]; frame(s, '<p class="lm-h">Pergunta ' + (q + 1) + ' de ' + s.q.length + '</p><p>' + esc(Q.q) + '</p>' + list(Q.o), 'Responda à pergunta para avançar.'); };
        show();
        box.onclick = e => { const b = e.target.closest('button.card'); if (!b || b.disabled) return; const Q = s.q[q];
          if (+b.dataset.i !== Q.a) { b.disabled = true; bad(b); say('Ainda não. Tente outra opção (a segunda tentativa vale 50 pontos).'); return; }
          const g = gain(); b.classList.add('ok'); box.querySelectorAll('.card').forEach(x => { x.disabled = true; }); say('Correto! +' + g + ' pontos. ' + Q.x);
          if (++q < s.q.length) more('Próxima pergunta', show); else endStage(); };
      },
      sand(s) {
        let p = 0, n = 0, busy = false;
        const pos = i => [i % 4, Math.floor(i / 4)];
        const dots = Array.from({ length: 16 }, (_, i) => '<button class="dot" data-i="' + i + '" aria-label="Ponto, linha ' + (pos(i)[1] + 1) + ', coluna ' + (pos(i)[0] + 1) + '"></button>').join('');
        const seg = (a, b) => '<line x1="' + (pos(a)[0] + 0.5) + '" y1="' + (pos(a)[1] + 0.5) + '" x2="' + (pos(b)[0] + 0.5) + '" y2="' + (pos(b)[1] + 0.5) + '"/>';
        const drawLine = k => { const pat = s.p[p]; let h = ''; for (let i = 1; i <= k && i < pat.length; i++) h += seg(pat[i - 1], pat[i]); box.querySelector('.sandline').innerHTML = h; box.querySelectorAll('.dot').forEach(d => d.classList.toggle('hi', pat.slice(0, k + 1).includes(+d.dataset.i) && k >= 0)); };
        const demo = () => { const pat = s.p[p]; busy = true; n = 0; say('Observe a linha…'); let k = 0;
          if (O.ui.calm()) { drawLine(pat.length); busy = false; say('Linha completa: ' + pat.map(i => '(' + (pos(i)[1] + 1) + ',' + (pos(i)[0] + 1) + ')').join(' → ') + '. Agora repita.'); return; }
          drawLine(0); timer = setInterval(() => { k++; drawLine(k); if (k >= pat.length - 1) { clearInterval(timer); setTimeout(() => { drawLine(-1); busy = false; say('Sua vez: repita a linha a partir do primeiro ponto.'); }, 700); } }, 600); };
        const start = () => { frame(s, '<div class="sand"><svg class="sandline" viewBox="0 0 4 4" aria-hidden="true"></svg>' + dots + '</div>', ''); box.querySelector('.acts').innerHTML = '<button class="btn sm" id="sd-again">Ver de novo</button>'; box.querySelector('#sd-again').onclick = () => { if (!busy) demo(); }; demo(); };
        start();
        box.onclick = e => { const b = e.target.closest('.dot'); if (!b || busy) return; const pat = s.p[p], i = +b.dataset.i;
          if (i !== pat[n]) { bad(b); n = 0; drawLine(-1); say('A linha é contínua: recomece pelo primeiro ponto. Use “Ver de novo” se precisar.'); return; }
          n++; drawLine(n - 1); box.querySelectorAll('.dot').forEach(d => d.classList.toggle('hi', pat.slice(0, n).includes(+d.dataset.i)));
          if (n === pat.length) { const g = gain(); say('Linha completa! +' + g + ' pontos.'); busy = true; if (++p < s.p.length) setTimeout(start, 900); else { box.querySelector('.acts').innerHTML = ''; endStage(); } } };
      }
    };
    function go() { box.onclick = null; kinds[G.stages[si].type](G.stages[si]); }
    function fin() {
      clearInterval(timer);
      const stars = Math.min(starCount, Math.floor((score / max) * starCount + 1e-9));
      const first = !O.save.get().done.includes(id);
      if (first) O.save.score(score);
      O.save.done(id); O.save.find('g-' + id); O.save.log('Concluiu o minijogo de ' + T.nome + ' com ' + score + ' pontos');
      const all = O.save.get().done.length >= O.data.territories.length;
      box.onclick = null;
      box.innerHTML = '<p class="lm-h">' + esc(G.title) + ' concluído</p><p class="fb" role="status">Pontuação: <b>' + score + ' de ' + max + '</b> · ' + stars + ' de ' + starCount + ' estrelas.</p>' +
        '<div class="found"><b>Descoberta: ' + esc(T.find.t) + '</b><p>' + esc(T.find.x) + '</p></div>' + (all ? '<div class="found"><b>Tesouro das Vozes</b><p>Você concluiu os minijogos de todos os territórios.</p></div>' : '') +
        '<div class="acts"><button class="btn" id="g-again">Jogar de novo</button><button class="btn" id="g-back">Voltar ao mapa</button></div>';
      box.querySelector('#g-again').onclick = () => { si = 0; score = 0; tries = 0; completedTasks = 0; go(); };
      box.querySelector('#g-back').onclick = () => O.ui.close(); O.ui.live('Minijogo concluído. Pontuação ' + score + '.');
    }
    go(); O.ui.dialog(G.title, box);
  }

  Object.keys(O.data.games).forEach(id => { O.games[id] = [{ label: 'Jogar: ' + O.data.games[id].title, open: () => run(id) }]; });
  O.games.aus = [{ label: 'Jogar: Language Match', open: () => O.langMatch.open() }];
})(window.OCEANIA = window.OCEANIA || {});
