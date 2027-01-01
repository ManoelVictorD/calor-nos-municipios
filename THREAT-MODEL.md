# Modelo de ameacas - Calor Nos Municipios

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. Sem coleta; exportacao do recorte e local e neutraliza formula de planilha.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://wfhsybrojqlgcxi5qmw61dpii.canarytokens.com/

## Fora de escopo declarado

O agregado oficial e o do INMET com data; a amostra por municipio e sintetica e rotulada, para demonstrar o recorte sem inventar dado municipal. Divergencia entre fontes aparece como divergencia, nunca como certeza. Confira o aviso vigente no INMET antes de decidir.

## Catalogo A57-A64 aplicado a este painel

| Item | Leitura neste repo | Controle ou N/A justificado |
|---|---|---|
| A57 catalogo de ameacas | Numero de calor sem fonte, amostra lida como oficial e exportacao com formula sao as ameacas vivas | Agregado do INMET separado da amostra sintetica rotulada em `src/lib/bi-dados.js` |
| A58 ASVS por risco | Sem login nem coleta; o dano e decisao de prefeitura ou familia sobre numero errado | Fonte e data em cada KPI, divergencia marcada como divergencia |
| A59 LLM e agente | N/A: nenhum modelo ou agente gera os numeros do painel | Agregacao deterministica e testavel em `src/lib/bi-core.js` |
| A60 KEV e inventario | Cadeia npm do Vite, Vitest e Stryker | `npm audit --audit-level=high`, Dependabot com cooldown e SBOM no CI |
| A61 SLSA e procedencia | Dashboard estatico publicado no Pages | Actions por SHA de 40 caracteres e `actions.lock` verificado no job de lockfile |
| A62 superficies extras | Leitura no celular durante a onda de calor, inclusive offline | PWA com `public/sw.js` e manifest; sem aplicativo desktop nem IoT |
| A63 humano e social | Boato de cidade fora do alerta ou projecao lida como vigencia oficial | Vigencia do INMET e projecao da Climatempo nunca somadas; roteiro manda confirmar no aviso vigente |
| A64 deteccao e resposta | Uptime horario, frescor diario e canario A49 vigiam o painel | Issue de alerta do uptime e procedimento em `docs/INCIDENT-RESPONSE.md` |

## Matriz de testes A65

As camadas de teste estao em `docs/MATRIZ-TESTES.md`: unidade do BI,
estados da interface, fuzz, mutacao, regressao visual em tres tamanhos
com axe e console silencioso, mais os testes antecipatorios de
permutacao e soma diferencial em `tests/antecipatorios.test.js`.
Hardware e firmware nao existem neste produto.
