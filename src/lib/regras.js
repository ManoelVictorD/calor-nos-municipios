
// regras.js - leitura da cidade no alerta, nucleo do Calor Nos Municipios.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Preencha a cidade.'];
  const erros = [];
  if (!String(e.cidade || '').trim()) erros.push('Informe o nome da cidade.');
  if (!['sudeste', 'sul', 'centro-oeste', 'nordeste', 'norte'].includes(e.regiao)) erros.push('Informe a regiao.');
  if (!['sim', 'nao'].includes(e.populacaoVulneravel)) erros.push('Informe pessoa vulneravel em casa.');
  if (!['sim', 'nao'].includes(e.pontoHidratacao)) erros.push('Informe o ponto de hidratacao.');
  return erros;
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const hoje = dataValida(hojeISO) ? hojeISO : '2026-12-27';
  const diasAlerta = diasEntre(hoje, '2026-12-28');
  const vulneravel = entrada.populacaoVulneravel === 'sim';
  const semPonto = entrada.pontoHidratacao === 'nao';
  const sinais = [
    { nivel: diasAlerta >= 0 ? 'grave' : 'atencao', titulo: diasAlerta >= 0 ? `Alerta vermelho vigente por mais ${diasAlerta} dia(s)` : 'Vigencia oficial do alerta encerrada',
      detalhe: 'Mais de 2,2 mil municipios cobertos, 5 graus acima da media por mais de cinco dias. Confira se a cidade consta no aviso do INMET.',
      fonte: REGRAS.alerta.fonte, dataFonte: REGRAS.alerta.dataFonte },
    { nivel: 'atencao', titulo: 'Projecao nao e vigencia',
      detalhe: 'Calor projetado ate 01/01/2027 nao estende o alerta oficial: divergencia entre fontes fica marcada, nao vira certeza.',
      fonte: REGRAS.projecao.fonte, dataFonte: REGRAS.projecao.dataFonte },
    { nivel: vulneravel ? 'grave' : 'ok', titulo: vulneravel ? 'Pessoa vulneravel em casa' : 'Sem pessoa vulneravel declarada',
      detalhe: 'Idoso, crianca e doente cronico pedem agua, sombra e confirmacao de bem-estar em horario combinado.',
      fonte: REGRAS.vulneravel.fonte, dataFonte: REGRAS.vulneravel.dataFonte },
    { nivel: semPonto ? 'atencao' : 'ok', titulo: semPonto ? 'Ponto de hidratacao nao conhecido' : 'Ponto de hidratacao conhecido',
      detalhe: 'Defesa civil e prefeitura decidem melhor com ponto de agua e sombra mapeados antes do pico.',
      fonte: REGRAS.alerta.fonte, dataFonte: REGRAS.alerta.dataFonte },
  ];
  return {
    ok: true, veredito: vulneravel && semPonto ? 'acao-hoje' : 'monitorar',
    rotulo: vulneravel && semPonto ? 'Acao hoje: agua, sombra e confirmacao' : 'Monitorar o alerta e hidratar',
    tituloResumo: 'CALOR NOS MUNICIPIOS - leitura da cidade',
    resumo: `${entrada.cidade} (${entrada.regiao}): alerta vermelho oficial ate 28/12/2026 as 18h, projecao de calor ate 01/01/2027 marcada como projecao.`,
    metricas: [
      { rotulo: 'Municipios no alerta', valor: '2,2 mil+' },
      { rotulo: 'Desvio de temperatura', valor: '5 graus' },
      { rotulo: 'Vigencia oficial', valor: '28/12 18h' },
      { rotulo: 'Projecao de calor', valor: 'ate 01/01' },
    ],
    sinais,
    listaConferencia: [
      'Confirmar a cidade no aviso vigente do INMET.',
      'Agua e sombra mapeadas para pessoa vulneravel.',
      'Suspender atividade ao ar livre no pico.',
      'Registrar fonte e data de cada numero usado na decisao.',
    ],
    textoPronto: `Calor em ${entrada.cidade}: alerta vermelho oficial ate 28/12/2026 as 18h em mais de 2,2 mil municipios, 5 graus acima da media. Projecao ate 01/01 e projecao, nao vigencia.`,
    roteiro: [
      'Ler o KPI oficial e a fonte no dashboard.',
      'Cruzar filtros de regiao e nivel na amostra rotulada.',
      'Decidir ponto de hidratacao e aviso a familia.',
      'Revisar quando o INMET atualizar o aviso.',
    ],
    alertas: [
      'Amostra municipal do dashboard e sintetica e rotulada.',
      'Numero sem fonte e data nao entra na decisao.',
      'Mal-estar no calor: ligue 192.',
    ],
  };
}
