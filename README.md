# OCEANIA.EXE — Atlas das Vozes (Etapa 1)

Jogo web educativo em pixel art sobre línguas e expressões culturais da Oceania, extensão digital do relatório *Atlas das Vozes* (COMIC 2026, Informática 1, EEEP Jeová Costa Lima, Russas–CE).

Projeto estático: HTML, CSS e JavaScript nativos, Canvas 2D, sem bibliotecas, sem backend e sem imagens externas (toda a pixel art é desenhada em código, em 320×180 e escalada com `image-rendering: pixelated`). Só as fontes vêm do Google Fonts (com fallbacks).

## Como executar
- Abra `index.html` no navegador, ou rode `python3 -m http.server` na pasta e acesse `http://localhost:8000`.

## Publicar no GitHub Pages
1. Crie um repositório e envie o conteúdo desta pasta para a branch `main` (o `index.html` na raiz).
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Aguarde a publicação e abra o endereço indicado.

## O que o jogo contém (v2)
- Tela inicial em pixel art: guarda-sol e cadeira dentro do mar, vento mexendo guarda-sol, palmeira e nuvens, água ondulando, menu em placa de madeira que não cobre a arte.
- Mapa do tesouro em pergaminho: 10 marcas X (uma por território), rota tracejada, bússola, navio pirata. X vermelho = novo, laranja = visitado, verde = minijogo concluído.
- Um minijogo por território: Austrália (Language Match), Aotearoa (linha do tempo e kapa haka), Vanuatu (desenhos na areia), Nova Caledônia (Kaneka), Fiji (Literary Quest e masi), Tonga (ngatu), Samoa (siapo), Ilhas Marshall (cartas de navegação), Havaí (Festival Finder e Digital Bridge), Polinésia Francesa (Heiva i Tahiti).
- Caderno de campo, Arquivo cultural, Créditos, salvamento em `localStorage`, opção de reduzir animações.

## Pendente
Sound Safari (precisa de áudio autorizado), telas separadas de Região e Conclusão.

## Estrutura
`index.html` · `css/style.css` · `js/{data,engine,scenes,minigames,systems}` (`engine/beach.js` e `engine/treasure.js` desenham as duas telas; `data/games.js` guarda os minijogos) · `docs/` (design system, conteúdo, fontes, testes) · `assets/` (reservada para a Etapa 2).
`js/data/archive.js` e `docs/sources.md` são gerados por `docs/build_archive.py` a partir do relatório.
