// bi-dados.js - agregado oficial separado da amostra sintetica rotulada.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: '2027-01-31' };
export const KPIS_OFICIAIS = [
  { valor: '2,2 mil+', rotulo: 'Municipios no alerta vermelho', variacao: 'Vigencia ate 28/12/2026 as 18h', fonte: 'INMET, alerta de 23/12/2026' },
  { valor: '5 graus', rotulo: 'Acima da media', variacao: 'Por mais de cinco dias', fonte: 'INMET, alerta de 23/12/2026' },
  { valor: '01/01/2027', rotulo: 'Projecao de calor', variacao: 'Projecao, nao vigencia oficial', fonte: 'Climatempo, dezembro de 2026' },
];
export const METODOLOGIA = [
  'Agregado oficial: alerta vermelho do INMET emitido em 23/12/2026, valido ate 28/12/2026 as 18h, mais de 2,2 mil municipios, 5 graus acima da media por mais de cinco dias.',
  'Amostra municipal: sintetica e rotulada, gerada com semente fixa para demonstrar filtros, serie, ranking, mapa e tabela sem inventar dado municipal real.',
  'Divergencia: projecao de calor ate 01/01/2027 e projecao de outra fonte, marcada como divergencia e nunca somada a vigencia oficial.',
  'Qualidade: numero sem fonte e data nao entra; recorte vazio mostra estado vazio; exportacao neutraliza formula.',
];
export const REGISTROS = [
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-23",
    "valor": 43
  },
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "laranja",
    "periodo": "2026-12-24",
    "valor": 32
  },
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-25",
    "valor": 46
  },
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-26",
    "valor": 19
  },
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "laranja",
    "periodo": "2026-12-27",
    "valor": 20
  },
  {
    "nome": "Cidade Amostra A",
    "grupoA": "Sudeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-28",
    "valor": 14
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "laranja",
    "periodo": "2026-12-23",
    "valor": 6
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "amarelo",
    "periodo": "2026-12-24",
    "valor": 6
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "vermelho",
    "periodo": "2026-12-25",
    "valor": 18
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "laranja",
    "periodo": "2026-12-26",
    "valor": 36
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "amarelo",
    "periodo": "2026-12-27",
    "valor": 23
  },
  {
    "nome": "Cidade Amostra B",
    "grupoA": "Sul",
    "grupoB": "vermelho",
    "periodo": "2026-12-28",
    "valor": 18
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-23",
    "valor": 25
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-24",
    "valor": 27
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "laranja",
    "periodo": "2026-12-25",
    "valor": 13
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-26",
    "valor": 17
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-27",
    "valor": 17
  },
  {
    "nome": "Cidade Amostra C",
    "grupoA": "Centro-Oeste",
    "grupoB": "laranja",
    "periodo": "2026-12-28",
    "valor": 33
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-23",
    "valor": 6
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "laranja",
    "periodo": "2026-12-24",
    "valor": 48
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-25",
    "valor": 42
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-26",
    "valor": 38
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "laranja",
    "periodo": "2026-12-27",
    "valor": 43
  },
  {
    "nome": "Cidade Amostra D",
    "grupoA": "Nordeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-28",
    "valor": 7
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "laranja",
    "periodo": "2026-12-23",
    "valor": 41
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "amarelo",
    "periodo": "2026-12-24",
    "valor": 29
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "vermelho",
    "periodo": "2026-12-25",
    "valor": 28
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "laranja",
    "periodo": "2026-12-26",
    "valor": 5
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "amarelo",
    "periodo": "2026-12-27",
    "valor": 44
  },
  {
    "nome": "Cidade Amostra E",
    "grupoA": "Norte",
    "grupoB": "vermelho",
    "periodo": "2026-12-28",
    "valor": 30
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-23",
    "valor": 24
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-24",
    "valor": 2
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "laranja",
    "periodo": "2026-12-25",
    "valor": 43
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-26",
    "valor": 32
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-27",
    "valor": 18
  },
  {
    "nome": "Cidade Amostra F",
    "grupoA": "Sudeste",
    "grupoB": "laranja",
    "periodo": "2026-12-28",
    "valor": 10
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "vermelho",
    "periodo": "2026-12-23",
    "valor": 41
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "laranja",
    "periodo": "2026-12-24",
    "valor": 23
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "amarelo",
    "periodo": "2026-12-25",
    "valor": 41
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "vermelho",
    "periodo": "2026-12-26",
    "valor": 43
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "laranja",
    "periodo": "2026-12-27",
    "valor": 16
  },
  {
    "nome": "Cidade Amostra G",
    "grupoA": "Sul",
    "grupoB": "amarelo",
    "periodo": "2026-12-28",
    "valor": 47
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "laranja",
    "periodo": "2026-12-23",
    "valor": 35
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-24",
    "valor": 11
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-25",
    "valor": 8
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "laranja",
    "periodo": "2026-12-26",
    "valor": 27
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "amarelo",
    "periodo": "2026-12-27",
    "valor": 21
  },
  {
    "nome": "Cidade Amostra H",
    "grupoA": "Centro-Oeste",
    "grupoB": "vermelho",
    "periodo": "2026-12-28",
    "valor": 4
  }
];
