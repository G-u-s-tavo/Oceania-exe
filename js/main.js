/* Orquestração: telas, diálogos, Caderno de campo, Arquivo cultural e Créditos. */
(function (O) {
  'use strict';
  const $ = s => document.querySelector(s), dlg = $('#dlg');
  const calm = () => document.body.classList.contains('calm');
  const live = msg => { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 40); };
  function dialog(title, node) { $('#dlg-t').textContent = title; $('#dlg-b').replaceChildren(node); dlg.showModal(); $('#dlg-b').scrollTop = 0; }
  O.ui = { calm, live, dialog, close: () => dlg.close() };
  O.games = O.games || {}; /* registro: O.games.<idTerritório> = [{ label, open }] — cada minijogo se registra aqui */

  function show(id) {
    $('#title').hidden = id !== 'title'; $('#atlas').hidden = id !== 'atlas';
    if (id === 'title') { O.atlas.hide(); O.title.start(); $('#b-continue').disabled = !O.save.hasProgress(); }
    else { O.title.stop(); O.atlas.show(); }
  }

  function el(html) { const d = document.createElement('div'); d.innerHTML = html; return d; }

  function notebook() {
    const s = O.save.get(), T = O.data.territories;
    const badges = { navegante: ['Selo Navegante', 'visitou 5 territórios'], cartografo: ['Selo Cartógrafo', 'visitou os 10 territórios'], 'lingua-viva': ['Selo Língua Viva', 'concluiu o Language Match'], tesouro: ['Selo Tesouro das Vozes', 'concluiu os minijogos dos 10 territórios'] };
    const cards = T.map(t => s.visited.includes(t.id)
      ? '<article class="note"><h4>' + t.find.t + ' <small>' + t.nome + '</small></h4><p>' + t.find.x + '</p></article>'
      : '<article class="note lock"><h4>Descoberta bloqueada</h4><p>Visite o território no atlas para desbloquear.</p></article>').join('');
    const lm = s.finds.includes('lm') ? '<article class="note"><h4>' + O.data.lmFind.split(': ')[0] + ' <small>Language Match</small></h4><p>' + O.data.lmFind.split(': ')[1] + '</p></article>' : '';
    const b = s.badges.length ? '<ul class="badges">' + s.badges.map(k => '<li><b>' + (badges[k] || [k, ''])[0] + '</b> — ' + (badges[k] || [k, 'conquista'])[1] + '</li>').join('') + '</ul>' : '<p>Nenhum selo ainda. Visite territórios e conclua os minijogos.</p>';
    const h = s.hist.length ? '<ol class="hist">' + s.hist.map(x => '<li><span class="mono">' + x.t + '</span> ' + x.txt + '</li>').join('') + '</ol>' : '<p>Sem atividades registradas.</p>';
    const d = el('<p class="chip">Territórios: ' + s.visited.length + '/' + T.length + ' · Minijogos: ' + s.done.length + '/' + T.length + ' · Pontos: ' + s.score + ' · Estrelas: ' + O.save.starsTotal() + '/' + T.length * O.rules.STAR_MAX + ' · Melhor Language Match: ' + s.lm.best + '</p><h3>Coleção de descobertas</h3><div class="notes">' + cards + lm + '</div><h3>Selos</h3>' + b + '<h3>Histórico de atividades</h3>' + h + '<div class="acts"><button class="btn sm" id="nb-reset">Apagar progresso</button></div>');
    d.querySelector('#nb-reset').onclick = () => { if (confirm('Apagar todo o progresso salvo neste navegador?')) { O.save.reset(); O.atlas.refresh(); show($('#atlas').hidden ? 'title' : 'atlas'); notebook(); } };
    dialog('Caderno de campo', d);
  }

  function archive() {
    const A = O.data.archive;
    const d = el('<p>Resumo do relatório de pesquisa que fundamenta o jogo. Os números entre colchetes remetem às referências abaixo.</p>' +
      '<details open><summary>Painéis expositivos</summary>' + A.panels.map(p => '<article class="note"><h4>' + p.n + '. ' + p.t + '</h4><p>' + p.x + '</p></article>').join('') + '</details>' +
      '<details><summary>Perguntas de mediação</summary>' + A.qa.map(q => '<article class="note"><h4>' + q.q + '</h4><p>' + q.a + '</p></article>').join('') + '</details>' +
      '<details><summary>Referências do relatório</summary><ol class="refs">' + A.refs.map(r => '<li>' + r + '</li>').join('') + '</ol></details>');
    dialog('Arquivo cultural', d);
  }

  function credits() {
    dialog('Créditos', el('<p><b>OCEANIA.EXE — Atlas das Vozes</b></p><p>Jogo educativo da turma de Informática 1 — Escola Estadual de Educação Profissional Jeová Costa Lima, Russas–CE — COMIC 2026.</p>' +
      '<p>Conteúdo baseado no relatório “Atlas das Vozes: línguas e expressões culturais da Oceania”. A Oceania não é uma unidade cultural nem uma tradição congelada: é uma região de sociedades vivas, com muitas línguas e formas próprias de conhecimento.</p>' +
      '<p>Arte: pixel art desenhada em código (Canvas 2D), sem imagens externas. Tipografia: Fraunces, Gaegu, Nunito e Fira Code (Google Fonts, licença OFL). Código em HTML, CSS e JavaScript nativos.</p>' +
      '<p>© 2026 Gustavo Santos - Projeto de game desenvolvido para a COMIC com o tema Oceania<p>'));
  }

  $('#b-start').onclick = () => O.title.leave(() => show('atlas'));
  $('#b-continue').onclick = () => O.title.leave(() => show('atlas'));
  $('#b-notebook').onclick = notebook; $('#b-archive').onclick = archive; $('#b-credits').onclick = credits;
  $('#a-nb').onclick = notebook; $('#a-home').onclick = () => show('title');
  $('#dlg-x').onclick = () => dlg.close();
  dlg.addEventListener('close', () => O.atlas.refresh());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  const rm = $('#o-reduce'), mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const applyCalm = () => { document.body.classList.toggle('calm', rm.checked || mq.matches); };
  rm.checked = O.save.get().reduce; applyCalm();
  rm.onchange = () => { O.save.reduce(rm.checked); applyCalm(); O.title.start(); };

  show('title');
})(window.OCEANIA = window.OCEANIA || {});
