/* Minijogos por território. Todo o conteúdo vem das fichas do relatório (js/data/territories.js).
   Pontuação: 100 por tarefa (item, par, pergunta ou linha), 50 com erro; estrelas em js/systems/scoring.js. Não defina maxScore/starCount aqui.
   Tipos: order (clique na ordem certa), pairs [termo, significado, explicação], pick (múltipla escolha, a = índice certo), sand (repita a linha contínua). */
(function (O) {
  'use strict';
  O.data = O.data || {};
  O.data.games = {
    nzl: { title: 'Kapa haka e te reo Māori', stages: [
      { type: 'order', title: 'Linha do tempo da revitalização', help: 'Clique nos marcos do primeiro ao último.', items: [
        { t: 'Petição em defesa da língua', x: 'A mobilização de 1972 é um dos marcos da revitalização.' },
        { t: 'Primeiro kōhanga reo', x: 'Foi o início da imersão linguística para crianças.' },
        { t: 'te reo Māori vira língua oficial', x: 'Hoje é uma das três línguas oficiais, ao lado do inglês e da NZSL.' }] },
      { type: 'pick', title: 'Artes e celebrações', help: 'Escolha a resposta certa.', q: [
        { q: 'O kapa haka se resume ao haka dos jogos esportivos?', o: ['Sim, é só o haka', 'Não: pode reunir haka, waiata, karanga, pao e discurso formal'], a: 1, x: 'É uma forma coletiva de artes performáticas Māori.' },
        { q: 'Com que frequência acontece o Te Matatini?', o: ['Todo ano', 'A cada dois anos (bienal)', 'A cada dez anos'], a: 1, x: 'É um festival bienal de kapa haka, com origem em 1972.' },
        { q: 'O que marca o Matariki?', o: ['O Ano-Novo Māori, ligado ao aparecimento das Plêiades', 'O fim da colheita de inverno', 'A abertura do Te Matatini'], a: 0, x: 'É tempo de reunir a comunidade, recordar quem partiu e olhar para o futuro.' },
        { q: 'Quais são exemplos de peças usadas por grupos de kapa haka?', o: ['Piupiu, pari e tīpare', 'Masi, ngatu e siapo', 'Rebbelib, mattang e conchas'], a: 0, x: 'Grupos de kapa haka usam peças como piupiu, pari e tīpare.' }] }] },
    vut: { title: 'Desenhos na areia', stages: [
      { type: 'sand', title: 'Repita a linha contínua', help: 'Observe o caminho e repita, ponto a ponto, sem levantar o dedo. Se errar, comece de novo.', p: [[0, 1, 2, 6, 10], [0, 4, 8, 9, 10, 6, 2, 3], [12, 8, 9, 5, 6, 10, 11, 7]] },
      { type: 'pick', title: 'Vanuatu em perguntas', help: 'Escolha a resposta certa.', q: [
        { q: 'Como se traça um desenho na areia de Vanuatu?', o: ['Com um dedo, em linha contínua, sobre uma grade imaginada', 'Com um pincel de pena', 'Com moldes de madeira'], a: 0, x: 'A UNESCO os descreve como uma forma multifuncional de “escrita” e os inscreveu em 2008.' },
        { q: 'Qual é a língua nacional de Vanuatu?', o: ['Bislama', 'Samoano', 'Te reo Māori'], a: 0, x: 'Bislama é língua nacional e oficial; inglês e francês também são oficiais.' },
        { q: 'Quem publicou Black Stone: Poems em 1983?', o: ['Grace Mera Molisa', 'Sia Figiel', 'Epeli Hauʻofa'], a: 0, x: 'Poeta, editora e figura política, ela escreve sobre política, sociedade, cultura e gênero.' }] }] },
    ncl: { title: 'Kaneka', stages: [
      { type: 'pick', title: 'O gênero Kaneka', help: 'Escolha a resposta certa.', q: [
        { q: 'Quando o Kaneka surgiu?', o: ['Em 1985–1986', 'Em 1963', 'Em 2008'], a: 0, x: 'Surgiu no contexto de mobilização cultural e política Kanak.' },
        { q: 'O que o Kaneka reúne?', o: ['Ritmos e instrumentos tradicionais com sonoridades contemporâneas', 'Só instrumentos de corda ocidentais', 'Apenas canto sem instrumentos'], a: 0, x: 'É um gênero contemporâneo criado a partir de referências Kanak.' },
        { q: 'Quem participou da formação do gênero?', o: ['Gilbert Téin, Moïse Wadra e Théo Menango', 'Epeli Hauʻofa e Sia Figiel', 'Grace Mera Molisa e Gilbert Téin'], a: 0, x: 'Os três participaram da formação do Kaneka.' },
        { q: 'Para muitos jovens, o Kaneka virou…', o: ['uma plataforma de posicionamento político e consciência cultural', 'um esporte coletivo', 'um tecido cerimonial'], a: 0, x: 'O gênero se ligou à afirmação cultural Kanak.' }] },
      { type: 'pairs', title: 'Quem, quando e o quê', help: 'Ligue cada termo ao significado.', pairs: [
        ['1985–1986', 'Surgimento do Kaneka', 'O Kaneka surgiu no contexto de mobilização cultural e política Kanak.'],
        ['Gilbert Téin, Moïse Wadra e Théo Menango', 'Participaram da formação do gênero', 'Os três participaram da formação do Kaneka.'],
        ['Kaneka', 'Gênero que une ritmos tradicionais e sonoridades contemporâneas', 'Foi criado a partir de referências Kanak e ligado à afirmação cultural.']] }] },
    fji: { title: 'Literary Quest e masi', stages: [
      { type: 'pairs', title: 'Quem escreveu o quê?', help: 'Ligue cada obra ao autor.', pairs: [
        ['Tales of the Tikongs', 'Epeli Hauʻofa', 'Sátira social sobre encontros entre comunidades insulares, especialistas estrangeiros, religião e política. Ele nasceu em Papua-Nova Guiné e ensinou em Fiji.'],
        ['Where We Once Belonged', 'Sia Figiel', 'Romance de formação sobre Alofa Filiga, adolescente de Samoa, na forma narrativa samoana suʻifefiloi.'],
        ['Black Stone: Poems (1983)', 'Grace Mera Molisa', 'Poeta, editora e figura política de Vanuatu.']] },
      { type: 'pick', title: 'Tecido de casca', help: 'Escolha a resposta certa.', q: [
        { q: 'O que é o masi?', o: ['Tecido de casca vegetal de Fiji, produzido por mulheres', 'Uma dança de Samoa', 'Um festival de Tahiti'], a: 0, x: 'Aparece em apresentações cerimoniais e eventos do ciclo de vida.' },
        { q: 'Quem produz o masi?', o: ['Mulheres', 'Navegantes', 'Competidores de festival'], a: 0, x: 'O masi é produzido por mulheres.' },
        { q: 'Onde Epeli Hauʻofa foi professor?', o: ['Universidade do Pacífico Sul, em Fiji', 'Universidade do Havaí', 'Uma escola em Samoa'], a: 0, x: 'Ele nasceu em Papua-Nova Guiné e ensinou em Fiji.' }] }] },
    tga: { title: 'Ngatu', stages: [
      { type: 'order', title: 'Do tronco ao tecido', help: 'Clique nas etapas do preparo do ngatu, na ordem.', items: [
        { t: 'Raspar a casca interna', x: 'A matéria-prima pode ser a casca interna da amoreira-de-papel.' },
        { t: 'Bater', x: 'Depois da raspagem vem o batimento.' },
        { t: 'Juntar as peças', x: 'As peças são unidas para formar o tecido.' },
        { t: 'Decorar', x: 'Por fim, o tecido recebe a decoração.' }] },
      { type: 'pick', title: 'Para que serve', help: 'Escolha a resposta certa.', q: [
        { q: 'Qual é o papel do ngatu em Tonga?', o: ['Tem papel importante em presentes e práticas culturais', 'Serve só como vela de canoa', 'É um instrumento musical'], a: 0, x: 'Ngatu é o nome local do tecido de casca decorado de Tonga.' },
        { q: 'Qual pode ser a matéria-prima do ngatu?', o: ['A casca interna da amoreira-de-papel', 'Fibras de algodão', 'Couro de animal'], a: 0, x: 'O tecido é preparado por raspagem, batimento, junção e decoração.' },
        { q: 'Samoa, Tonga e Fiji usam exatamente as mesmas técnicas e padrões de tecido de casca?', o: ['Sim, são idênticos', 'Não: técnicas, nomes, padrões e usos variam', 'Só Fiji produz tecido de casca'], a: 1, x: 'Siapo, ngatu e masi são tecidos de casca com particularidades locais.' }] }] },
    sam: { title: 'Siapo', stages: [
      { type: 'pairs', title: 'Palavras de Samoa', help: 'Ligue cada termo ao significado.', pairs: [
        ['Siapo', 'Tecido de casca vegetal de Samoa', 'É decorado à mão ou por fricção sobre uma matriz.'],
        ['ʻUpeti', 'Matriz entalhada usada na decoração por fricção', 'A decoração por fricção usa uma matriz entalhada chamada ʻupeti.'],
        ['Cerimônias, casamentos e funerais', 'Ocasiões em que o siapo é usado', 'Essas são as ocasiões citadas no relatório.'],
        ['Suʻifefiloi', 'Forma narrativa samoana de Where We Once Belonged', 'Sia Figiel usa essa forma no romance.']] },
      { type: 'pick', title: 'Literatura de Samoa', help: 'Escolha a resposta certa.', q: [
        { q: 'Quem narra Where We Once Belonged?', o: ['Alofa Filiga, adolescente de Samoa', 'Um navegante marshallense', 'Uma poeta de Vanuatu'], a: 0, x: 'O romance aborda vida comunitária, expectativas sociais, gênero e identidade.' },
        { q: 'Como o siapo pode ser decorado?', o: ['À mão ou por fricção sobre uma matriz entalhada', 'Só com carimbos de metal', 'Só por impressão digital'], a: 0, x: 'A matriz entalhada chama-se ʻupeti.' }] }] },
    mhl: { title: 'Cartas de navegação', stages: [
      { type: 'pairs', title: 'Como ler a carta', help: 'Ligue cada elemento ao que ele representa.', pairs: [
        ['Conchas', 'Ilhas', 'As conchas indicam ilhas.'],
        ['Hastes', 'Relações entre ondas e ondulações', 'As hastes representam essas relações.'],
        ['Rebbelib e mattang', 'Nomes de cartas de navegação marshallenses', 'São feitas com hastes e conchas.']] },
      { type: 'pick', title: 'Mapa ou modelo?', help: 'Escolha a resposta certa.', q: [
        { q: 'As cartas marshallenses são mapas modernos, com escala e coordenadas?', o: ['Sim', 'Sim, mas sem conchas', 'Não: eram modelos de aprendizagem para orientar a canoa entre ilhas'], a: 2, x: 'É tecnologia de navegação feita com materiais simples.' },
        { q: 'De que materiais são feitas as cartas de navegação marshallenses?', o: ['Hastes e conchas', 'Metal e vidro', 'Pergaminho e tinta'], a: 0, x: 'Rebbelib e mattang são feitas com hastes e conchas.' }] }] },
    haw: { title: 'Festival Finder e Digital Bridge', stages: [
      { type: 'pairs', title: 'Hula e festival', help: 'Ligue cada termo ao significado.', pairs: [
        ['Hula kahiko', 'Associa-se a repertórios de canto e instrumentos tradicionais', 'As categorias de hula têm histórias e protocolos próprios.'],
        ['Hula ʻauana', 'Desenvolveu formas modernas, incluindo instrumentos de corda ocidentais', 'É a outra categoria citada no relatório.'],
        ['Merrie Monarch em 1963', 'Começou como evento cultural e turístico', 'Foi o começo do festival.'],
        ['Merrie Monarch em 1971', 'Passou a enfatizar a preservação e a continuidade do hula', 'A mudança acompanhou o Renascimento Havaiano.']] },
      { type: 'pick', title: 'Arquivo digital', help: 'Escolha a resposta certa.', q: [
        { q: 'O que é o Kaipuleohone?', o: ['Arquivo digital da Universidade do Havaí com registros de línguas pequenas e ameaçadas', 'Uma categoria de hula', 'Um tipo de tecido de casca'], a: 0, x: 'Guarda áudios, vídeos, fotos, notas, dicionários e transcrições. Cada item tem condições de acesso definidas por quem o depositou.' },
        { q: 'Quem define as condições de acesso aos itens do Kaipuleohone?', o: ['Quem depositou o item', 'Qualquer visitante do site', 'O governo federal'], a: 0, x: 'O acesso respeita as condições estabelecidas por quem depositou cada item.' }] }] },
    pyf: { title: 'Heiva i Tahiti', stages: [
      { type: 'pairs', title: 'Onde acontece cada festival?', help: 'Ligue o festival ao território.', pairs: [
        ['Heiva i Tahiti', 'Polinésia Francesa', 'Reúne grupos de diferentes partes do território em competições de canto, música e dança.'],
        ['Te Matatini', 'Aotearoa', 'Festival bienal de kapa haka.'],
        ['Merrie Monarch', 'Havaí', 'Festival ligado ao hula e ao Renascimento Havaiano.']] },
      { type: 'pick', title: 'Heiva i Tahiti', help: 'Escolha a resposta certa.', q: [
        { q: 'De onde vêm os grupos que participam do Heiva?', o: ['De diferentes partes da Polinésia Francesa', 'De uma única ilha', 'Só de fora do território'], a: 0, x: 'É uma celebração importante no calendário do território.' },
        { q: 'O que o Heiva mostra, segundo o relatório?', o: ['Transmissão e visibilidade pública de tradições performáticas', 'Uma prova de navegação', 'Um arquivo de línguas'], a: 0, x: 'É um exemplo de como tradições performáticas circulam e ganham visibilidade.' }] }] }
  };
})(window.OCEANIA = window.OCEANIA || {});
