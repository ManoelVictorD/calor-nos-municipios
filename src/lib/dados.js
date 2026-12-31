// dados.js - fatos, fontes e validade de Calor Nos Municipios.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-01-31" };
export const REGRAS = {
  "alerta": { fonte: "INMET, alerta vermelho de calor emitido em 23/12/2026 e valido ate 28/12/2026 as 18h, cobrindo mais de 2,2 mil municipios, com temperaturas 5 graus acima da media por mais de cinco dias", dataFonte: "2026-12-23" },
  "projecao": { fonte: "Climatempo projeta calor ate 01/01/2027, conforme divulgacao de dezembro de 2026; projecao nao e vigencia oficial do alerta", dataFonte: "2026-12-23" },
  "vulneravel": { fonte: "Idosos, criancas e doentes cronicos sao os mais vulneraveis na onda de calor, conforme divulgacao de dezembro de 2026", dataFonte: "2026-12-23" }
};
export const OPCOES = {
  "regiao": [
    "sudeste",
    "sul",
    "centro-oeste",
    "nordeste",
    "norte"
  ],
  "populacaoVulneravel": [
    "sim",
    "nao"
  ],
  "pontoHidratacao": [
    "sim",
    "nao"
  ]
};
export const ROTULOS_OPCAO = {
  "regiao": {
    "sudeste": "Sudeste",
    "sul": "Sul",
    "centro-oeste": "Centro-Oeste",
    "nordeste": "Nordeste",
    "norte": "Norte"
  },
  "populacaoVulneravel": {
    "sim": "Sim, ha pessoa vulneravel",
    "nao": "Nao ha"
  },
  "pontoHidratacao": {
    "sim": "Sim, conhecido",
    "nao": "Nao ou nao sei"
  }
};
export const CAMPOS_TEXTO = ["cidade"];
export const EXEMPLO = {
  "cidade": "Belo Horizonte",
  "regiao": "sudeste",
  "populacaoVulneravel": "sim",
  "pontoHidratacao": "nao"
};
export const AVISO = "O agregado oficial e o do INMET com data; a amostra por municipio e sintetica e rotulada, para demonstrar o recorte sem inventar dado municipal. Divergencia entre fontes aparece como divergencia, nunca como certeza. Confira o aviso vigente no INMET antes de decidir.";
