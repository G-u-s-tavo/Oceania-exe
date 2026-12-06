/* Dados do Language Match — conteúdo do relatório (seções 4 e 5). Formato: [termo, significado, explicação]. */
(function (O) {
  'use strict';
  O.data = O.data || {};
  O.data.lm = [
    { title: 'Papéis das línguas', help: 'Ligue cada língua ao papel que ela ocupa. Vanuatu e Aotearoa têm situações linguísticas diferentes.', pairs: [
      ['Bislama', 'Língua nacional de Vanuatu e meio de comunicação amplo', 'Bislama é língua nacional e uma das oficiais; funciona como língua de contato entre muitas línguas locais.'],
      ['Inglês e francês (Vanuatu)', 'Línguas oficiais, ao lado do Bislama', 'Em Vanuatu o cenário combina línguas locais, línguas coloniais e uma língua de comunicação ampla.'],
      ['Línguas vernaculares de Vanuatu', 'Mais de 100 línguas locais, segundo o governo', 'O governo informa mais de 100 línguas vernaculares no arquipélago.'],
      ['Te reo Māori', 'Uma das três línguas oficiais de Aotearoa', 'É oficial ao lado do inglês e da língua de sinais neozelandesa (NZSL).']
    ] },
    { title: 'Linha do tempo do te reo Māori', help: 'Ligue cada ano ao marco da revitalização.', pairs: [
      ['1972', 'Petição em defesa da língua', 'A mobilização de 1972 é um dos marcos da revitalização.'],
      ['1982', 'Primeiro kōhanga reo, com imersão linguística para crianças', 'O movimento kōhanga reo começou em 1982.'],
      ['1987', 'Māori reconhecido como língua oficial', 'O reconhecimento oficial veio em 1987.']
    ] },
    { title: 'Números com fonte e ano', help: 'Ligue cada número ao que ele realmente mede.', pairs: [
      ['177', 'Línguas indígenas faladas ou usadas na Austrália (NILS4, 2025–26)', 'É o retrato de um período, não uma contagem definitiva de todas as línguas históricas.'],
      ['113', 'Dessas, línguas em retomada, revitalização ou reativação (NILS4, 2025–26)', 'Os números não significam que todas tenham o mesmo número de falantes ou a mesma vitalidade.'],
      ['76.978', 'Pessoas que falavam língua Aboriginal ou Torres Strait Islander em casa (Censo 2021, ABS)', 'Mede pessoas que relataram usar essas línguas em casa, não o total de línguas nem a vitalidade de cada uma.']
    ] }
  ];
  O.data.lmFind = 'Línguas em contexto: língua oficial, nacional, local e de comunicação ampla são papéis diferentes, e números de levantamentos distintos não medem a mesma coisa.';
})(window.OCEANIA = window.OCEANIA || {});
