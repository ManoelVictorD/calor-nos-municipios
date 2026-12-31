# Calor Nos Municipios

Dashboard completo do alerta vermelho de calor: KPIs oficiais com variacao e fonte, filtros cruzados por regiao e nivel, serie temporal, ranking, distribuicao, mapa em grade, tabela ordenavel e exportavel, metodologia e divergencia entre fontes marcada como divergencia.

**Demo:** https://manoelvictord.github.io/calor-nos-municipios/
**Repositorio:** https://github.com/ManoelVictorD/calor-nos-municipios

## A dor

O alerta vermelho do INMET cobre mais de 2,2 mil municipios ate 28/12/2026 e cada fonte publica numero e prazo diferentes. Prefeitura pequena, defesa civil e familia nao sabem se a propria cidade esta dentro nem ate quando o calor fica.

## O que a ferramenta faz

Dashboard BI completo: KPIs oficiais do alerta com fonte e data, filtros cruzados, serie de dias do alerta, ranking, distribuicao, mapa em grade, tabela detalhada exportavel e metodologia com qualidade e frescor. Amostra municipal sintetica rotulada para explorar o recorte, separada do agregado oficial.

## Numeros do caso, com recorte

- **2,2 mil+**: municipios no alerta vermelho
- **28/12 18h**: fim da vigencia do alerta
- **5 graus**: acima da media por mais de 5 dias

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- INMET, alerta vermelho de calor emitido em 23/12/2026 e valido ate 28/12/2026 as 18h, cobrindo mais de 2,2 mil municipios, com temperaturas 5 graus acima da media por mais de cinco dias (conferido em 2026-12-23).
- Climatempo projeta calor ate 01/01/2027, conforme divulgacao de dezembro de 2026; projecao nao e vigencia oficial do alerta (conferido em 2026-12-23).
- Idosos, criancas e doentes cronicos sao os mais vulneraveis na onda de calor, conforme divulgacao de dezembro de 2026 (conferido em 2026-12-23).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-01-31. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

O agregado oficial e o do INMET com data; a amostra por municipio e sintetica e rotulada, para demonstrar o recorte sem inventar dado municipal. Divergencia entre fontes aparece como divergencia, nunca como certeza. Confira o aviso vigente no INMET antes de decidir.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://wfhsybrojqlgcxi5qmw61dpii.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
