/* Language Match: ligue termos a significados em três rodadas, com explicação a cada acerto. */
(function (O) {
  'use strict';
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function open() {
    const rounds = O.data.lm, box = document.createElement('div');
    let r = 0, score = 0, sel = null, done = new Set(), tries = {};

    const say = txt => { box.querySelector('#lm-fb').textContent = txt; };

    function round() {
      const R = rounds[r], idx = R.pairs.map((_, i) => i), right = shuffle(idx.slice());
      done = new Set(); sel = null; tries = {};
      box.innerHTML = '<p class="lm-h">Rodada ' + (r + 1) + ' de ' + rounds.length + ' — ' + R.title + '</p><p>' + R.help + '</p>' +
        '<div class="lm-grid"><div class="lm-col" role="group" aria-label="Termos">' + idx.map(i => '<button class="card" data-l="' + i + '" aria-pressed="false">' + R.pairs[i][0] + '</button>').join('') + '</div>' +
        '<div class="lm-col" role="group" aria-label="Significados">' + right.map(i => '<button class="card alt" data-r="' + i + '">' + R.pairs[i][1] + '</button>').join('') + '</div></div>' +
        '<p class="fb" id="lm-fb" role="status" aria-live="polite">Escolha um termo à esquerda e, depois, o significado correspondente à direita.</p>' +
        '<p class="chip">Pontos: <span id="lm-sc">' + score + '</span></p><div class="acts" id="lm-next"></div>';
    }

    function finish() {
      const max = rounds.reduce((a, x) => a + x.pairs.length * O.rules.POINTS, 0), stars = O.rules.stars(score, max), res = O.save.result('aus', score, max, stars);
      O.save.lm(score); O.save.find('lm'); O.save.badge('lingua-viva'); O.save.done('aus'); O.save.log('Concluiu o Language Match com ' + score + ' pontos');
      box.innerHTML = '<p class="lm-h">Language Match concluído</p><p class="fb" role="status">Pontuação: <b>' + score + ' de ' + max + '</b> · ' + stars + ' de 3 estrelas. Selo Língua Viva conquistado.</p>' +
        '<div class="found"><b>Descoberta: ' + O.data.lmFind.split(': ')[0] + '</b><p>' + O.data.lmFind.split(': ')[1] + '</p></div>' +
        '<div class="acts"><button class="btn" id="lm-again">Jogar de novo</button><button class="btn" id="lm-back">Voltar ao atlas</button></div>';
      box.querySelector('#lm-again').onclick = () => { r = 0; score = 0; round(); };
      box.querySelector('#lm-back').onclick = () => O.ui.close();
      O.ui.live('Language Match concluído. Pontuação ' + score + '.');
    }

    box.addEventListener('click', e => {
      const b = e.target.closest('button.card'); if (!b || b.disabled) return;
      const R = rounds[r];
      if (b.dataset.l !== undefined) {
        sel = +b.dataset.l;
        box.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        say('Termo escolhido: ' + R.pairs[sel][0] + '. Agora escolha o significado.'); return;
      }
      if (sel === null) { say('Escolha primeiro um termo na coluna da esquerda.'); return; }
      const ri = +b.dataset.r;
      if (ri === sel) {
        const gain = tries[sel] ? O.rules.half : O.rules.POINTS; score += gain; done.add(sel);
        [box.querySelector('[data-l="' + sel + '"]'), b].forEach(x => { x.classList.add('ok'); x.disabled = true; x.setAttribute('aria-pressed', 'true'); });
        say('Correto! +' + gain + ' pontos. ' + R.pairs[sel][2]); box.querySelector('#lm-sc').textContent = score; sel = null;
        if (done.size === R.pairs.length) {
          const nx = box.querySelector('#lm-next'), last = r === rounds.length - 1;
          nx.innerHTML = '<button class="btn" id="lm-go">' + (last ? 'Ver resultado' : 'Próxima rodada') + '</button>';
          nx.firstChild.onclick = () => { if (last) finish(); else { r++; round(); } }; nx.firstChild.focus();
        }
      } else {
        tries[sel] = (tries[sel] || 0) + 1; b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad');
        say('Ainda não: essa combinação não corresponde. Releia o termo e tente outra opção (com erro, o acerto vale 50 pontos).');
      }
    });
    round(); O.ui.dialog('Language Match', box);
  }

  O.langMatch = { open };
})(window.OCEANIA = window.OCEANIA || {});
