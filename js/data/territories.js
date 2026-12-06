/* Territórios, geografia simplificada (lon/lat) e fichas — conteúdo extraído do relatório acadêmico. */
(function (O) {
  'use strict';
  O.data = O.data || {};

  /* Contornos aproximados (lon, lat). Longitudes a leste de 180° usam valores negativos (ex.: -172). */
  O.data.land = {
    aus: [[113.5, -22], [114.2, -26], [113.5, -28], [115, -34.3], [118, -35], [123.5, -34], [126, -32.3], [131, -31.5], [134, -32.8], [135.8, -35], [137.5, -33], [138, -35.3], [140, -38], [143.5, -38.8], [146.4, -39.1], [147.5, -38], [150, -37.4], [151.2, -34], [153, -31], [153.6, -28.5], [153, -25.5], [150.5, -22.5], [149, -20.5], [146.3, -19], [145.4, -15], [143.5, -14], [142.5, -10.7], [141.5, -13], [141.6, -16.5], [139.5, -17.5], [137, -15.8], [135.5, -14.8], [136.8, -12.2], [132.5, -11.5], [130.1, -12.4], [129.5, -14.8], [127, -14], [125, -15.2], [122.5, -17.5], [121, -19.5], [117.5, -20.7], [114.5, -21.7]],
    tas: [[144.7, -40.8], [148.3, -40.9], [148, -43.2], [146.2, -43.6], [145.2, -42.2]],
    nzN: [[172.7, -34.4], [174.5, -35.8], [175.5, -36.5], [178.5, -37.7], [177, -39.2], [176, -41.3], [175, -41.6], [174.8, -39.9], [173.8, -39.2], [174.7, -37.6], [173.8, -36.2]],
    nzS: [[172.7, -40.5], [174.3, -41.7], [173.2, -43.2], [171.2, -44.4], [170.7, -45.9], [169, -46.6], [166.6, -46], [167.3, -44.4], [168.4, -43.3], [170.3, -42.8], [171.6, -41.6]],
    ng: [[131, -1], [134, -0.8], [135.5, -3.3], [138, -1.5], [141, -2.6], [144, -3.8], [146, -5.5], [147.5, -6.2], [148, -8], [150, -10.4], [147.5, -10.2], [144.5, -7.7], [143, -9], [141, -9.1], [139, -8.2], [138, -8.5], [138.3, -6], [136.5, -4.5], [133.5, -4], [132.5, -2.7]],
    nc: [[164, -20.2], [165.3, -20.6], [167.1, -22.2], [166.5, -22.5], [164.6, -21.2], [163.9, -20.6]],
    /* ilhas: c = centro, r = raio em pixels do mapa (ampliado para legibilidade), t = tipo (3 vulcânica, 5 atol) */
    isl: [
      { c: [167.2, -15.4], r: 2.4, t: 3 }, { c: [168.3, -16.5], r: 1.8, t: 3 }, { c: [168.2, -17.7], r: 2, t: 3 }, { c: [169, -19.4], r: 1.7, t: 3 },
      { c: [178, -17.8], r: 3.2, t: 3 }, { c: [179.3, -16.5], r: 2.4, t: 3 },
      { c: [187.6, -13.6], r: 2.2, t: 3 }, { c: [188.5, -14], r: 1.7, t: 3 },
      { c: [185.2, -21.2], r: 1.8, t: 3 }, { c: [185.8, -19.8], r: 1.4, t: 3 }, { c: [185.7, -18.6], r: 1.6, t: 3 },
      { c: [204.5, 19.6], r: 3.6, t: 3 }, { c: [203.6, 20.8], r: 2.2, t: 3 }, { c: [202, 21.4], r: 2, t: 3 }, { c: [200.6, 22], r: 1.8, t: 3 },
      { c: [210.5, -17.7], r: 2.6, t: 3 }, { c: [219.5, -9], r: 2.2, t: 3 },
      { c: [159.5, -9], r: 2.6, t: 3 }, { c: [157.5, -8], r: 2.2, t: 3 }, { c: [161.5, -10.5], r: 2.2, t: 3 }, { c: [150.5, -5.8], r: 3, t: 3 },
      { c: [171.2, 7.1], r: 3.6, t: 5 }, { c: [168.7, 7.7], r: 3.2, t: 5 }, { c: [172.9, 5.4], r: 3, t: 5 }, { c: [170, 9.4], r: 3, t: 5 },
      { c: [218, -17], r: 3.4, t: 5 }, { c: [215.8, -16], r: 3, t: 5 }, { c: [214.2, -15.7], r: 2.8, t: 5 }, { c: [215.7, -18.6], r: 3, t: 5 }, { c: [217.4, -14.4], r: 2.8, t: 5 }
    ]
  };

  O.data.secoes = { lang: 'Línguas', cult: 'Expressões culturais', lit: 'Literatura', fest: 'Festas e celebrações', tech: 'Comunicação e tecnologia' };

  /* side = lado do rótulo do pino; src = números das referências do relatório (ver Arquivo cultural) */
  O.data.territories = [
    { id: 'aus', nome: 'Austrália', curto: 'Austrália', reg: 'Austrália', lon: 134, lat: -25.5, z: 2.2, side: 'b', win: 128, hit: ['aus', 'tas'], src: [9, 10, 11, 24],
      f: { lang: 'O levantamento NILS4 registra 177 línguas indígenas faladas ou usadas em 2025–26; 113 estavam em retomada, revitalização ou reativação. Isso não significa que todas tenham o mesmo número de falantes ou a mesma vitalidade. No Censo (ABS), 49.764 pessoas falavam uma língua Aboriginal ou Torres Strait Islander em casa em 2001; 63.754 em 2016; 76.978 em 2021.',
        cult: 'Songlines (ou Dreaming Tracks) são sistemas de conhecimento ligados a caminhos por Country e céu. Narrativas, canções e conhecimento do território podem transmitir lugares, rotas, relações ancestrais, ecologia e práticas sazonais. Não são simplesmente “músicas que funcionam como GPS”: são sistemas culturais específicos de cada povo e lugar.' },
      find: { t: 'Songlines', x: 'Caminhos por Country e céu, ligados a narrativas e canções; específicos de cada povo e lugar.' } },
    { id: 'nzl', nome: 'Aotearoa (Nova Zelândia)', curto: 'Aotearoa', reg: 'Polinésia', lon: 173.2, lat: -40, z: 3, side: 'l', hit: ['nzN', 'nzS'], src: [4, 5, 6, 19],
      f: { lang: 'Te reo Māori é uma das três línguas oficiais, ao lado do inglês e da língua de sinais neozelandesa (NZSL). Marcos da revitalização: petição de 1972, primeiro kōhanga reo em 1982 (imersão linguística para crianças) e reconhecimento como língua oficial em 1987.',
        cult: 'Kapa haka é uma forma coletiva de artes performáticas Māori: pode reunir haka, waiata (canções), karanga (chamado), pao e discurso formal. Não se resume ao haka dos jogos esportivos. Grupos usam peças como piupiu, pari e tīpare.',
        fest: 'Te Matatini é um festival bienal de kapa haka, com origem em 1972, que também contribui para a revitalização do te reo Māori. Matariki marca o Ano-Novo Māori, ligado ao aparecimento das Plêiades: tempo de reunir a comunidade, recordar quem partiu e olhar para o futuro.' },
      find: { t: 'Kapa haka e te reo Māori', x: 'Voz, corpo, memória e ocasião social: o kapa haka é mais amplo que o haka.' } },
    { id: 'vut', nome: 'Vanuatu', curto: 'Vanuatu', reg: 'Melanésia', lon: 167.6, lat: -16.6, z: 3, side: 'l', src: [2, 17, 18, 23],
      f: { lang: 'O governo informa mais de 100 línguas vernaculares. Bislama é a língua nacional e uma das oficiais; inglês e francês também são oficiais. O cenário combina línguas locais, línguas coloniais e uma língua de comunicação ampla.',
        cult: 'Os desenhos na areia são traçados com um dedo, em linha contínua, geralmente sobre uma grade imaginada. A UNESCO os descreve como uma forma multifuncional de “escrita” e os inscreveu em 2008. Não são apenas decoração: seus padrões carregam camadas de significado.',
        lit: 'Grace Mera Molisa, poeta, editora e figura política, publicou Black Stone: Poems em 1983. Sua escrita aborda questões políticas, sociais, culturais e de gênero.' },
      find: { t: 'Desenhos na areia', x: 'Uma linha contínua pode comunicar histórias, rituais e conhecimentos. Reconhecidos pela UNESCO em 2008.' } },
    { id: 'ncl', nome: 'Nova Caledônia', curto: 'Nova Caledônia', reg: 'Melanésia', lon: 165.8, lat: -21.3, z: 3, side: 'l', src: [3],
      f: { cult: 'O Kaneka surgiu em 1985–1986, no contexto de mobilização cultural e política Kanak, unindo ritmos e instrumentos tradicionais a sonoridades contemporâneas. Gilbert Téin, Moïse Wadra e Théo Menango participaram da formação do gênero, que se tornou uma plataforma de posicionamento político e consciência cultural entre jovens.' },
      find: { t: 'Kaneka', x: 'Gênero contemporâneo, criado a partir de referências Kanak, ligado à afirmação cultural.' } },
    { id: 'fji', nome: 'Fiji', curto: 'Fiji', reg: 'Melanésia', lon: 178.3, lat: -17.9, z: 3, side: 't', src: [13, 16],
      f: { cult: 'Masi é o tecido de casca vegetal de Fiji, produzido por mulheres e presente em apresentações cerimoniais e eventos do ciclo de vida. Técnicas, nomes, padrões e usos variam entre Samoa, Tonga e Fiji.',
        lit: 'Epeli Hauʻofa, nascido em Papua-Nova Guiné e professor na Universidade do Pacífico Sul, em Fiji, escreveu Tales of the Tikongs, sátira social sobre encontros entre comunidades insulares, especialistas estrangeiros, religião e política.' },
      find: { t: 'Masi', x: 'Tecido de casca vegetal feito por mulheres, usado em cerimônias e no ciclo de vida.' } },
    { id: 'tga', nome: 'Tonga', curto: 'Tonga', reg: 'Polinésia', lon: 185.3, lat: -20.7, z: 3, side: 'r', src: [14],
      f: { cult: 'Ngatu é o nome local do tecido de casca decorado de Tonga, com papel importante em presentes e práticas culturais. A matéria-prima pode ser a casca interna da amoreira-de-papel; o tecido é preparado por raspagem, batimento, junção e decoração.' },
      find: { t: 'Ngatu', x: 'Tecido de casca decorado, com papel importante em presentes e práticas culturais.' } },
    { id: 'sam', nome: 'Samoa', curto: 'Samoa', reg: 'Polinésia', lon: 188, lat: -13.8, z: 3, side: 't', src: [12, 15],
      f: { cult: 'Siapo é o tecido de casca vegetal de Samoa, decorado à mão ou por fricção sobre uma matriz entalhada chamada ʻupeti. As peças são usadas em cerimônias, casamentos e funerais.',
        lit: 'Sia Figiel escreveu Where We Once Belonged, romance de formação narrado em torno de Alofa Filiga, adolescente em Samoa, na forma narrativa samoana suʻifefiloi. Aborda vida comunitária, expectativas sociais, gênero e identidade.' },
      find: { t: 'Siapo', x: 'Tecido de casca com matriz ʻupeti, usado em cerimônias, casamentos e funerais.' } },
    { id: 'mhl', nome: 'Ilhas Marshall', curto: 'Ilhas Marshall', reg: 'Micronésia', lon: 171.3, lat: 7.3, z: 3, side: 'r', src: [8],
      f: { cult: 'As cartas de navegação marshallenses (como rebbelib e mattang) são feitas com hastes e conchas: as conchas indicam ilhas e as hastes representam relações entre ondas e ondulações. Não são mapas modernos com escala e coordenadas; eram modelos de aprendizagem para orientar a canoa entre ilhas.' },
      find: { t: 'Cartas de navegação', x: 'Hastes e conchas ensinam a ler ondas e ondulações: tecnologia de navegação feita com materiais simples.' } },
    { id: 'haw', nome: 'Havaí (Hawaiʻi)', curto: 'Havaí', reg: 'Polinésia', lon: 204.3, lat: 20.2, z: 3, side: 'b', src: [7, 22],
      f: { cult: 'Hula kahiko associa-se a repertórios de canto e instrumentos tradicionais; hula ʻauana desenvolveu formas modernas, incluindo instrumentos de corda ocidentais. As categorias têm histórias e protocolos próprios.',
        fest: 'O Merrie Monarch Festival começou em 1963 como evento cultural e turístico. Em 1971 passou a enfatizar a preservação e a continuidade do hula e da cultura havaiana, em sintonia com o Renascimento Havaiano.',
        tech: 'Kaipuleohone, da Universidade do Havaí, é um arquivo digital de áudios, vídeos, fotografias, notas, dicionários e transcrições de línguas pequenas e ameaçadas. Cada item tem condições de acesso definidas por quem o depositou.' },
      find: { t: 'Hula e Merrie Monarch', x: 'Hula kahiko e ʻauana têm histórias e protocolos próprios; o festival acompanhou o Renascimento Havaiano.' } },
    { id: 'pyf', nome: 'Polinésia Francesa', curto: 'Polinésia Francesa', reg: 'Polinésia', lon: 210.6, lat: -17.7, z: 3, side: 'b', src: [20],
      f: { fest: 'Heiva i Tahiti é uma celebração cultural importante no calendário do território, reunindo grupos de diferentes partes da Polinésia Francesa em competições de canto, música e dança. É um exemplo de transmissão e visibilidade pública de tradições performáticas.' },
      find: { t: 'Heiva i Tahiti', x: 'Competições de canto, música e dança de grupos de diferentes partes do território.' } }
  ];
})(window.OCEANIA = window.OCEANIA || {});
