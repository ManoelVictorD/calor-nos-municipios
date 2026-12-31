# Especialistas - Calor Nos Municipios

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| apache/superset (arsenal, BI) | dashboard completo com filtros cruzados, ranking e tabela exportavel | src/app-bi.js |
| zcreativelabs/react-simple-maps (A108, 31/12) | mapa como leitura principal do territorio | mapa em grade por regiao com drill-down |
| spiculedata/saiku (A108, 31/12) | exploracao OLAP por recorte sem perder a fonte | filtros de regiao e nivel cruzando KPIs e tabela |
| vizzuhq/vizzu-lib (arsenal, narrativa de dados) | serie temporal como historia do alerta, nao enfeite | aba Serie temporal do dashboard |
