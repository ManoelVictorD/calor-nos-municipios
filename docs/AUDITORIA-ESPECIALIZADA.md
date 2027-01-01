# Auditoria especializada: Calor Nos Municipios

Vereditos conferidos em 2026-12-31 sobre o painel publicado. O alerta
vermelho do INMET cobre mais de 2,2 mil municípios até 28/12/2026 às
18h, com 5 graus acima da média por mais de cinco dias; a projeção de
calor até 01/01/2027 fica marcada como projeção, e a amostra municipal
é sintética e rotulada, separada do agregado oficial.

| Auditor | Veredito | Evidência conferida |
|---|---|---|
| AUD-01 Design e personalidade | PASSA | Identidade de mapa de calor em papel de jornal, vermelho de alerta `#b3261e` e azul de fonte `#1d4e89`, tokens em `docs/DESIGN.md` e mapa em grade de municípios como motivo próprio, com diferenciação registrada contra dashboard genérico |
| AUD-02 Layout visual | PASSA | Screenshot desktop, tablet e celular em `tests/visual/resultado-desktop.png`, `resultado-tablet.png` e `resultado-mobile.png` olhados com rubrica de overflow, sobreposição e corte; baselines comparadas em `scripts/visual-regression.mjs` no gate visual de 3 viewports |
| AUD-03 UX e navegação | PASSA | Percurso exercitado nas abas do dashboard com filtros cruzados de região e nível, busca, ranking, mapa em grade e tabela exportável; foco visível, alvos de toque de pelo menos 44 px e estados vazio e erro em `tests/ui.test.js` |
| AUD-04 Acessibilidade e performance | PASSA | Axe em `scripts/axe-check.mjs`, budget em `scripts/performance-budget.mjs` e contraste AA conferidos no gate visual do CI, com `lighthouserc.json` versionado e cor nunca como único sinal do nível |
| AUD-05 Front-end e código | PASSA | Console silencioso em `scripts/console-check.mjs`, zero innerHTML com dado externo em `src/ui.js`, agregação pura isolada em `src/lib/bi-core.js`, lint e typecheck no CI |
| AUD-06 Dados e segurança do núcleo | PASSA | Agregado oficial e amostra sintética separados em `src/lib/bi-dados.js`, exportação CSV com fórmula de planilha neutralizada em `celulaCsv`, fuzz com seed fixo e frescor válido até 2027-01-31 |
| AUD-07 Integração do fluxo | PASSA | Fluxo ponta a ponta da leitura da cidade ao dashboard filtrado e à exportação coberto em `tests/bi.test.js`, `tests/regras.test.js` e `tests/ui.test.js`, com 25 casos nos 6 arquivos de teste |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência, decisão e evidência em `docs/ESPECIALISTAS.md`: Superset sustenta filtros cruzados e tabela exportável em `src/app-bi.js`, a referência de mapas sustenta a grade por região e a de narrativa sustenta a série temporal do alerta |
| AUD-09 Cético independente | PASSA | Segunda verificação tentando refutar os totais: 48 registros da amostra somam 1220 no bruto e 1220 no agrupado por região, permutação da ordem preserva cada total e apertar filtro nunca aumenta o recorte, travado em `tests/antecipatorios.test.js` |
