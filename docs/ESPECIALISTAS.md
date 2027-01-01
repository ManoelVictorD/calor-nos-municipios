# Especialistas: Calor Nos Municipios

Vereditos por disciplina conferidos em 2026-12-31, na cadeia referência,
decisão e evidência, amarrados ao HEAD publicado. N/A só onde a
superfície não existe neste painel, com o motivo na própria linha.

| Disciplina | Veredito | Evidência |
|---|---|---|
| ESP-01 Produto e requisitos | PASSA | Dor de prefeitura, defesa civil e família sem saber se a cidade está nos mais de 2,2 mil municípios do alerta vermelho até 28/12/2026, em `docs/PRODUTO.md` |
| ESP-02 Arquitetura de software | PASSA | Agregação pura em `src/lib/bi-core.js`, dados em `src/lib/bi-dados.js`, dashboard em `src/app-bi.js` e decisão em `docs/architecture.md` |
| ESP-03 UX, UI e design system | PASSA | Mapa de calor em papel de jornal com tokens em `docs/DESIGN.md`, abas, filtros cruzados e estados completos |
| ESP-04 Front-end | PASSA | Vite com textContent, CSP restritiva, console silencioso e typecheck no CI |
| ESP-05 Back-end e API | N/A | Sem servidor, API ou banco: leitura e filtros rodam no navegador, superfície inexistente |
| ESP-06 Dados e BI | PASSA | KPIs oficiais do INMET com fonte e data, amostra sintética rotulada de 48 registros e divergência com a projeção marcada, em `src/lib/bi-dados.js` |
| ESP-07 Mobile e PWA | PASSA | Manifest e service worker em `public/`, leitura responsiva de 320 a 1920 px no gate visual |
| ESP-08 Desktop | N/A | Sem aplicativo desktop empacotado: superfície inexistente |
| ESP-09 IoT e embarcados | N/A | Sem firmware, sensor ou hardware próprio: superfície inexistente |
| ESP-10 Cloud, DevOps e SRE | PASSA | GitHub Pages, CI completo, uptime horário, frescor diário e SLO em `docs/SLO.md` |
| ESP-11 Segurança ofensiva | PASSA | Fuzz das funções puras, CSV com fórmula neutralizada e canário A49 plantado sem acesso à URL |
| ESP-12 Segurança defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, Trivy, ZAP baseline, SBOM e actions pinadas por SHA |
| ESP-13 Privacidade, LGPD e governança de IA Aplicada | PASSA | Sem coleta e sem dado pessoal; cidade informada fica no aparelho, em `PRIVACY.md` |
| ESP-14 QA e testes em todas as camadas | PASSA | Matriz em `docs/MATRIZ-TESTES.md`, cobertura com thresholds e mutação Stryker com break 92 |
| ESP-15 Performance | PASSA | Budget em `scripts/performance-budget.mjs` e `lighthouserc.json` executados no gate visual |
| ESP-16 Acessibilidade | PASSA | Axe no gate visual, foco visível, skip link e cores forçadas em `elevacao-a11y.css` sem depender do vermelho do alerta |
| ESP-17 Código limpo e higiene | PASSA | Lint, format-check, knip e pre-commit versionados e rodando no CI |
| ESP-18 Documentação e DX | PASSA | README com fontes e limites, produto, design, dicionário de dados, matriz e runbook em `docs/` |
| ESP-19 Release e supply chain | PASSA | Lockfile, Dependabot, SBOM CycloneDX, `actions.lock` verificado e release pelo Pages |
| ESP-20 Observabilidade e incidente | PASSA | Uptime horário com issue de alerta, `docs/INCIDENT-RESPONSE.md` e runbook específico do painel |
| ESP-21 Dados, ML e IA Aplicada | PASSA | Metodologia e qualidade declaradas em `src/lib/bi-dados.js` e dicionário em `docs/DICIONARIO-DE-DADOS.md`; sem modelo de ML, cartão de modelo é N/A por superfície inexistente |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| apache/superset (arsenal, BI) | dashboard completo com filtros cruzados, ranking e tabela exportavel | src/app-bi.js |
| zcreativelabs/react-simple-maps (A108, 31/12) | mapa como leitura principal do territorio | mapa em grade por regiao com drill-down |
| spiculedata/saiku (A108, 31/12) | exploracao OLAP por recorte sem perder a fonte | filtros de regiao e nivel cruzando KPIs e tabela |
| vizzuhq/vizzu-lib (arsenal, narrativa de dados) | serie temporal como historia do alerta, nao enfeite | aba Serie temporal do dashboard |
