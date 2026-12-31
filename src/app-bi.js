
// app-bi.js - dashboard completo: filtros cruzam todos os graficos.
import { REGISTROS, KPIS_OFICIAIS, FRESCOR, METODOLOGIA } from './lib/bi-dados.js';
import { filtrar, agrupar, serieTemporal, distribuicao, ordenar, paraCsv, formatar } from './lib/bi-core.js';

const estado = { aba: 'visao', filtroA: 'todos', filtroB: 'todos', busca: '', ordem: 'valor', detalhe: null };
const $ = (id) => /** @type {HTMLInputElement} */ (document.getElementById(id));
function el(tag, classe, texto) {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto != null) n.textContent = texto;
  return n;
}
function registrosFiltrados() {
  return filtrar(REGISTROS, estado);
}
function barras(itens, rotulo) {
  const caixa = el('div', 'grafico');
  caixa.setAttribute('role', 'group');
  caixa.setAttribute('aria-label', rotulo);
  const max = Math.max(1, ...itens.map((i) => i.valor));
  for (const item of itens) {
    const linha = el('button', 'barra-linha');
    linha.type = 'button';
    linha.append(el('span', 'barra-rotulo', item.rotulo));
    const trilho = el('span', 'barra-trilho');
    const preenchido = el('span', 'barra-preenchida');
    preenchido.style.width = `${Math.round((item.valor / max) * 100)}%`;
    trilho.append(preenchido);
    linha.append(trilho, el('span', 'barra-valor', formatar(item.valor)));
    linha.addEventListener('click', () => { estado.detalhe = item; renderizar(); });
    caixa.append(linha);
  }
  if (!itens.length) caixa.append(el('p', 'vazio', 'Nenhum registro neste recorte. Limpe os filtros para voltar.'));
  return caixa;
}
function linhaSerie(pontos) {
  const caixa = el('div', 'grafico serie');
  caixa.setAttribute('role', 'group');
  caixa.setAttribute('aria-label', 'Serie temporal do recorte filtrado');
  const max = Math.max(1, ...pontos.map((p) => p.valor));
  for (const p of pontos) {
    const coluna = el('button', 'coluna-serie');
    coluna.type = 'button';
    const barra = el('span', 'coluna-barra');
    barra.style.height = `${Math.max(4, Math.round((p.valor / max) * 100))}%`;
    coluna.append(barra, el('span', 'coluna-rotulo', p.rotulo), el('span', 'coluna-valor', formatar(p.valor)));
    coluna.addEventListener('click', () => { estado.detalhe = p; renderizar(); });
    caixa.append(coluna);
  }
  return caixa;
}
function tabela(registros) {
  const ordenados = ordenar(registros, estado.ordem);
  const t = el('table', 'tabela');
  const cab = el('thead'); const tr = el('tr');
  for (const [campo, rotulo] of [['nome', 'Registro'], ['grupoA', 'Grupo'], ['grupoB', 'Categoria'], ['periodo', 'Periodo'], ['valor', 'Valor']]) {
    const th = el('th');
    const b = el('button', 'ordenar', rotulo); b.type = 'button';
    b.addEventListener('click', () => { estado.ordem = campo; renderizar(); });
    th.append(b); tr.append(th);
  }
  cab.append(tr); t.append(cab);
  const corpo = el('tbody');
  for (const r of ordenados.slice(0, 100)) {
    const linha = el('tr');
    linha.tabIndex = 0;
    for (const v of [r.nome, r.grupoA, r.grupoB, r.periodo, formatar(r.valor)]) linha.append(el('td', '', String(v)));
    linha.addEventListener('click', () => { estado.detalhe = { rotulo: r.nome, valor: r.valor, extra: `${r.grupoA} - ${r.grupoB} - ${r.periodo}` }; renderizar(); });
    corpo.append(linha);
  }
  t.append(corpo);
  if (!ordenados.length) {
    const linha = el('tr'); const td = el('td', '', 'Recorte vazio: nenhum registro passa nos filtros.');
    td.colSpan = 5; linha.append(td); corpo.append(linha);
  }
  return t;
}
function mapaGrade(itens) {
  const caixa = el('div', 'mapa-grade');
  caixa.setAttribute('role', 'group');
  caixa.setAttribute('aria-label', 'Mapa em grade por grupo, intensidade pelo valor');
  const max = Math.max(1, ...itens.map((i) => i.valor));
  for (const item of itens) {
    const celula = el('button', 'celula-mapa');
    celula.type = 'button';
    celula.style.borderWidth = `${2 + Math.round(4 * (item.valor / max))}px`;
    celula.append(el('strong', '', item.rotulo), el('span', '', formatar(item.valor)));
    celula.addEventListener('click', () => { estado.detalhe = item; renderizar(); });
    caixa.append(celula);
  }
  return caixa;
}
function renderizar() {
  const registros = registrosFiltrados();
  const destino = $('bi-conteudo');
  destino.replaceChildren();
  const total = registros.reduce((s, r) => s + r.valor, 0);
  const kpis = el('div', 'kpis');
  for (const kpi of KPIS_OFICIAIS) {
    const c = el('article', 'kpi');
    c.append(el('span', 'kpi-valor', kpi.valor), el('span', 'kpi-rotulo', kpi.rotulo),
      el('span', 'kpi-variacao', kpi.variacao), el('span', 'kpi-fonte', kpi.fonte));
    kpis.append(c);
  }
  const recorte = el('article', 'kpi kpi-recorte');
  recorte.append(el('span', 'kpi-valor', formatar(total)), el('span', 'kpi-rotulo', 'Total do recorte filtrado (amostra)'),
    el('span', 'kpi-variacao', `${registros.length} registro(s) apos os filtros`),
    el('span', 'kpi-fonte', 'Amostra sintetica rotulada, nao e o agregado oficial'));
  kpis.append(recorte);
  destino.append(kpis);
  if (estado.detalhe) {
    const d = el('aside', 'detalhe');
    d.setAttribute('aria-live', 'polite');
    d.append(el('h3', '', `Detalhe: ${estado.detalhe.rotulo}`),
      el('p', '', `Valor no recorte: ${formatar(estado.detalhe.valor)}${estado.detalhe.extra ? ` - ${estado.detalhe.extra}` : ''}`));
    const fechar = el('button', 'botao-secundario', 'Fechar detalhe'); fechar.type = 'button';
    fechar.addEventListener('click', () => { estado.detalhe = null; renderizar(); });
    d.append(fechar); destino.append(d);
  }
  const secoes = {
    visao: () => [el('h3', '', 'Leitura do recorte'), barras(agrupar(registros, 'grupoA'), 'Barras por grupo')],
    serie: () => [el('h3', '', 'Serie temporal'), linhaSerie(serieTemporal(registros))],
    ranking: () => [el('h3', '', 'Ranking'), barras(agrupar(registros, 'nome').slice(0, 10), 'Ranking dos maiores')],
    distribuicao: () => [el('h3', '', 'Distribuicao por categoria'), barras(distribuicao(registros), 'Distribuicao')],
    mapa: () => [el('h3', '', 'Mapa em grade por grupo'), mapaGrade(agrupar(registros, 'grupoA'))],
    tabela: () => [el('h3', '', 'Tabela detalhada ordenavel'), tabela(registros)],
    metodologia: () => {
      const caixa = el('div', 'metodologia');
      for (const p of METODOLOGIA) caixa.append(el('p', '', p));
      caixa.append(el('p', '', `Frescor: conferido em ${FRESCOR.atualizadoEm}, valido ate ${FRESCOR.validoAte}. Qualidade: agregado oficial separado da amostra sintetica; divergencia entre fontes aparece como divergencia, nunca como certeza.`));
      return [el('h3', '', 'Metodologia, fontes e qualidade'), caixa];
    },
  };
  for (const no of secoes[estado.aba]()) destino.append(no);
  for (const aba of document.querySelectorAll('[data-aba]')) {
    aba.setAttribute('aria-selected', String(aba.getAttribute('data-aba') === estado.aba));
  }
}
function iniciar() {
  const gruposA = [...new Set(REGISTROS.map((r) => r.grupoA))].sort();
  const gruposB = [...new Set(REGISTROS.map((r) => r.grupoB))].sort();
  for (const [id, valores, chave] of [['filtro-a', gruposA, 'filtroA'], ['filtro-b', gruposB, 'filtroB']]) {
    const select = $(id);
    select.append(new Option('Todos', 'todos'));
    for (const v of valores) select.append(new Option(v, v));
    select.addEventListener('change', () => { estado[chave] = select.value; estado.detalhe = null; renderizar(); });
  }
  $('busca').addEventListener('input', (e) => { estado.busca = /** @type {HTMLInputElement} */ (e.target).value; renderizar(); });
  $('limpar').addEventListener('click', () => {
    estado.filtroA = 'todos'; estado.filtroB = 'todos'; estado.busca = ''; estado.detalhe = null;
    $('filtro-a').value = 'todos'; $('filtro-b').value = 'todos'; $('busca').value = '';
    renderizar();
  });
  $('exportar-csv').addEventListener('click', () => {
    const blob = new Blob([paraCsv(registrosFiltrados())], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'recorte.csv'; link.click();
    URL.revokeObjectURL(url);
  });
  for (const aba of document.querySelectorAll('[data-aba]')) {
    aba.addEventListener('click', () => { estado.aba = aba.getAttribute('data-aba'); renderizar(); });
  }
  renderizar();
}
iniciar();
