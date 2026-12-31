
// bi-core.js - agregacoes puras do dashboard, testaveis sem navegador.
function normalizar(texto) {
  return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
export function filtrar(registros, { filtroA = 'todos', filtroB = 'todos', busca = '' } = {}) {
  const termo = normalizar(busca);
  return registros.filter((r) =>
    (filtroA === 'todos' || r.grupoA === filtroA) &&
    (filtroB === 'todos' || r.grupoB === filtroB) &&
    (!termo || normalizar(`${r.nome} ${r.grupoA} ${r.grupoB}`).includes(termo)));
}
export function agrupar(registros, campo) {
  const mapa = new Map();
  for (const r of registros) mapa.set(r[campo], (mapa.get(r[campo]) || 0) + r.valor);
  return [...mapa.entries()].map(([rotulo, valor]) => ({ rotulo, valor }))
    .sort((a, b) => b.valor - a.valor || a.rotulo.localeCompare(b.rotulo));
}
export function serieTemporal(registros) {
  return agrupar(registros, 'periodo').sort((a, b) => a.rotulo.localeCompare(b.rotulo));
}
export function distribuicao(registros) {
  return agrupar(registros, 'grupoB');
}
export function ordenar(registros, campo) {
  return [...registros].sort((a, b) => {
    if (typeof a[campo] === 'number') return b[campo] - a[campo];
    return String(a[campo]).localeCompare(String(b[campo]));
  });
}
export function celulaCsv(valor) {
  const texto = String(valor ?? '');
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replace(/"/g, '""')}"`;
}
export function paraCsv(registros) {
  const linhas = ['nome;grupo;categoria;periodo;valor'];
  for (const r of registros) {
    linhas.push([r.nome, r.grupoA, r.grupoB, r.periodo, r.valor].map(celulaCsv).join(';'));
  }
  return linhas.join('\n');
}
export function formatar(valor) {
  return Number(valor || 0).toLocaleString('pt-BR');
}
export function variacao(atual, anterior) {
  if (!anterior) return null;
  return Math.round(((atual - anterior) / anterior) * 1000) / 10;
}
