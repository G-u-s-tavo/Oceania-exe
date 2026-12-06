/* Regras únicas de pontuação e estrelas, usadas por todos os minijogos (Language Match incluso). */
(function (O) {
  'use strict';
  const POINTS = 100, STAR_MAX = 3;
  /* Concluir o minijogo vale 1 estrela; 60% dos pontos valem 2; 90% valem 3. */
  const stars = (score, max) => max > 0 && score >= max * 0.9 ? 3 : max > 0 && score >= max * 0.6 ? 2 : 1;
  const label = n => n + ' de ' + STAR_MAX + (n === 1 ? ' estrela' : ' estrelas');
  O.rules = { POINTS, STAR_MAX, stars, label, half: POINTS / 2 };
})(window.OCEANIA = window.OCEANIA || {});
