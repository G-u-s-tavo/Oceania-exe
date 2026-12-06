# Relatório de testes (Etapa 1.1)
Teste automatizado com Chromium headless (Playwright), em 1280×720 e 390×780, abrindo `index.html` por `file://`:
- Tela inicial renderiza; "Iniciar expedição" executa a transição e abre o atlas.
- Clique em pino abre a ficha do território e conta a visita (1/10).
- Language Match: 3 rodadas concluídas pelo teste, 1000/1000 pontos, selo registrado.
- Caderno de campo reflete pontos e visita; após recarregar a página, "Continuar exploração" fica habilitado (localStorage).
- Sem rolagem horizontal nos dois tamanhos. Único erro de console: falha ao baixar Google Fonts, porque o ambiente de teste não tem internet.
- Sem dependências JavaScript externas (verificado nos arquivos: só scripts próprios).

Não testado: aparelhos reais, leitores de tela, navegação completa só por teclado, Safari e Firefox. Em retrato (390 px), pinos próximos (Vanuatu e Nova Caledônia) podem exigir aproximar o mapa antes de tocar.

## v2
Playwright, 1280×720: tela inicial e mapa renderizam sem erro de JavaScript; os 9 minijogos novos foram jogados por script até o fim com pontuação máxima e salvaram o progresso. Não testado: celular real, leitor de tela, Safari e Firefox, toque no mapa em retrato.

## v3 (auditoria dos minijogos)
Playwright, 1280×720: os 9 minijogos do motor foram jogados por script até o fim (com um erro proposital nas etapas de ordem); nenhum erro de JavaScript. Resultado: 500–700 pontos conforme o número de tarefas, 3 estrelas em todos, recorde salvo sem duplicar pontos. Não testado: Language Match após a mudança de regra, celular real, leitor de tela.
