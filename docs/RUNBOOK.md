# Operação do painel Calor Nos Municipios durante a onda

## O que este painel promete, e o que ele não promete

O agregado oficial é o alerta vermelho do INMET emitido em 23/12/2026,
válido até 28/12/2026 às 18h, cobrindo mais de 2,2 mil municípios com
5 graus acima da média por mais de cinco dias. A projeção de calor até
01/01/2027 é de outra fonte e aparece marcada como projeção. A amostra
municipal de 48 registros é sintética e rotulada. Quem opera este
painel protege essas três fronteiras; misturar qualquer uma delas é o
incidente mais grave que ele pode ter.

## Publicação de aviso novo do INMET

Quando o INMET emitir aviso novo, a atualização começa em
`src/lib/bi-dados.js`: KPIs oficiais com fonte e data, metodologia
revista e frescor refeito, hoje válido até 31/01/2027. A amostra
sintética só muda se o recorte de demonstração mudar, e continua
rotulada. Antes da subida, rode `npm ci --ignore-scripts`,
`npm run test:coverage`, `npm run build` e confira no navegador os
filtros cruzados de região e nível, o mapa em grade, o ranking e a
exportação da tabela. A publicação é o workflow
`.github/workflows/pages.yml` a partir da main, com CI verde no HEAD,
incluindo gate visual em três tamanhos e axe.

## Sinais de saúde que importam

O uptime horário vigia a demo e abre issue de alerta se o Pages cair.
O workflow de frescor roda `npm run check:frescor` todo dia e reprova
ao vencer a validade: painel vencido não pode seguir se apresentando
como leitura atual do calor. Saúde de conteúdo se confere abrindo
https://manoelvictord.github.io/calor-nos-municipios/ e lendo os três
KPIs: municípios no alerta, desvio de 5 graus e vigência com hora.
Se a projeção aparecer sem o rótulo de projeção, trate como defeito
bloqueante mesmo com a página respondendo 200.

## Diagnóstico por tipo de falha

Número estranho no dashboard: compare o total agrupado com a soma
bruta dos registros; `tests/antecipatorios.test.js` trava essa
igualdade, então divergência aponta edição manual em `bi-dados.js` sem
passar pelo teste. Filtro devolvendo cidade fora da região: o defeito
está em `filtrar`, em `src/lib/bi-core.js`, e o teste de permutação
mostra se a ordem dos registros passou a importar. Exportação abrindo
como fórmula na planilha: confira `celulaCsv`, que neutraliza prefixo
perigoso. Página fora do ar com CI verde: olhe primeiro o run do
`pages.yml` e depois o uptime, nessa ordem, antes de mexer em código.

## Volta para a versão anterior

Rollback é reverter o commit na main e republicar pelo Pages, sem
banco para migrar e sem estado de servidor para restaurar. Se o aviso
novo foi publicado com vigência errada, a volta vem com correção
explícita no painel e no `CHANGELOG.md`, porque prefeitura e defesa
civil podem ter decidido sobre o número errado. O resumo curto fica em
`docs/ROLLBACK.md`; o critério de quando voltar é simples: número
oficial errado no ar não espera a próxima janela, volta na hora.

## Contatos e escalação

Relato de uso e bug pelos templates de issue, sem dado pessoal.
Vulnerabilidade ou orientação de calor que ponha pessoa em risco vai
pelo Private Vulnerability Reporting ou pelo contato de `SECURITY.md`,
com primeira resposta em até 7 dias corridos. Decisão sobre trocar
fonte, encerrar o recorte ou aposentar o painel é do mantenedor, dono
do repositório; na ausência dele, mantém-se a última leitura com fonte
e data visíveis e o aviso para confirmar no INMET antes de decidir.
Mal-estar no calor não é assunto deste painel: o roteiro manda ligar
192.
