/* Salvamento local (localStorage). Sem dependências. */
(function (O) {
  'use strict';
  const KEY = 'oceania.exe.v1';
  const blank = () => ({ visited: [], finds: [], badges: [], done: [], score: 0, best: {}, lm: { best: 0, runs: 0 }, hist: [], reduce: false });
  let s = load();

  function load() {
    try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return blank(); }
  }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* armazenamento indisponível */ } }
  const add = (arr, v) => { if (!arr.includes(v)) { arr.push(v); return true; } return false; };

  O.save = {
    get: () => s,
    hasProgress: () => s.visited.length > 0 || s.score > 0,
    visit(id, nome) { const n = add(s.visited, id); if (n) this.log('Visitou ' + nome); persist(); return n; },
    done(id) { const n = add(s.done, id); persist(); return n; },
    find(id) { const n = add(s.finds, id); persist(); return n; },
    badge(id) { const n = add(s.badges, id); persist(); return n; },
    score(n) { s.score += n; persist(); },
    log(txt) { s.hist.unshift({ t: new Date().toISOString().slice(0, 16).replace('T', ' '), txt }); s.hist = s.hist.slice(0, 20); persist(); },
    /* Guarda o melhor resultado de cada minijogo; o total de pontos só cresce quando o recorde é superado (sem farm por repetição). */
    result(id, score, max, stars) {
      const prev = s.best[id] || { score: 0, stars: 0 };
      s.score += Math.max(0, score - prev.score);
      s.best[id] = { score: Math.max(prev.score, score), max, stars: Math.max(prev.stars, stars) };
      persist(); return { record: score > prev.score, best: s.best[id] };
    },
    starsTotal: () => Object.values(s.best).reduce((a, b) => a + b.stars, 0),
    lm(score) { s.lm.runs++; s.lm.best = Math.max(s.lm.best, score); persist(); },
    reduce(b) { s.reduce = !!b; persist(); },
    reset() { const r = s.reduce; s = blank(); s.reduce = r; persist(); }
  };
})(window.OCEANIA = window.OCEANIA || {});
