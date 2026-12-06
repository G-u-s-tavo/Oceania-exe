"""Gera js/data/archive.js e docs/sources.md a partir do texto extraído do relatório (nada é digitado à mão)."""
import re, json, sys
t = open(sys.argv[1], encoding='utf-8').read()
panels = []
for m in re.finditer(r'## PAINEL (\d+) — (.+?)\n\n\| (.+?) \|\n', t):
    title = m.group(2).capitalize().replace('oceania', 'Oceania')
    panels.append({'n': int(m.group(1)), 't': title, 'x': m.group(3)})
qa = [{'q': q, 'a': a} for q, a in re.findall(r'\*\*([^*\n]+\?)\*\*\n\n([^\n]+)', t)]
refs_txt = t.split('# REFERÊNCIAS\n\n')[1].split('\n\n# APÊNDICE')[0]
refs = [r.strip() for r in refs_txt.split('\n\n') if r.strip()]
data = {'panels': panels, 'qa': qa, 'refs': refs}
js = "/* GERADO por docs/build_archive.py a partir do relatório acadêmico. Não editar à mão. */\n(function (O) {\n  'use strict';\n  O.data = O.data || {};\n  O.data.archive = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n})(window.OCEANIA = window.OCEANIA || {});\n"
open('js/data/archive.js', 'w', encoding='utf-8').write(js)
md = '# Fontes do conteúdo cultural\n\nTodo o conteúdo vem do relatório *Atlas das Vozes: línguas e expressões culturais da Oceania* (turma de Informática 1, EEEP Jeová Costa Lima, Russas–CE, 2026). A numeração abaixo é a das referências do relatório e corresponde aos números citados nas fichas do jogo.\n\n' + '\n'.join('%d. %s' % (i + 1, r) for i, r in enumerate(refs)) + '\n'
open('docs/sources.md', 'w', encoding='utf-8').write(md)
print(len(panels), 'painéis;', len(qa), 'perguntas;', len(refs), 'referências')
