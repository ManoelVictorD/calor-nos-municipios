import { describe, it, expect } from 'vitest';
import { filtrar, agrupar, distribuicao, serieTemporal } from '../src/lib/bi-core.js';
import { REGISTROS } from '../src/lib/bi-dados.js';

// Testes antecipatorios (A109): invariantes da amostra rotulada que
// devem valer sob permutacao, recorte e reagregacao, nao so no exemplo.
describe('antecipatorios do dashboard: metamorfico e diferencial', () => {
  it('metamorfico: inverter a ordem dos registros nao muda nenhum total agrupado', () => {
    const invertidos = [...REGISTROS].reverse();
    expect(agrupar(invertidos, 'grupoA')).toEqual(agrupar(REGISTROS, 'grupoA'));
    expect(distribuicao(invertidos)).toEqual(distribuicao(REGISTROS));
    expect(serieTemporal(invertidos)).toEqual(serieTemporal(REGISTROS));
  });

  it('metamorfico: apertar o filtro nunca aumenta o recorte nem inventa registro', () => {
    const todos = filtrar(REGISTROS, {});
    for (const regiao of [...new Set(REGISTROS.map((r) => r.grupoA))]) {
      const recorte = filtrar(REGISTROS, { filtroA: regiao });
      expect(recorte.length).toBeLessThanOrEqual(todos.length);
      for (const registro of recorte) expect(todos).toContain(registro);
      const cruzado = filtrar(REGISTROS, { filtroA: regiao, filtroB: 'vermelho' });
      expect(cruzado.length).toBeLessThanOrEqual(recorte.length);
    }
  });

  it('diferencial: agrupar confere com a soma manual independente por regiao', () => {
    const manual = new Map();
    for (const r of REGISTROS) manual.set(r.grupoA, (manual.get(r.grupoA) || 0) + r.valor);
    for (const linha of agrupar(REGISTROS, 'grupoA')) {
      expect(linha.valor).toBe(manual.get(linha.rotulo));
    }
    const totalAgrupado = agrupar(REGISTROS, 'grupoA').reduce((s, l) => s + l.valor, 0);
    const totalBruto = REGISTROS.reduce((s, r) => s + r.valor, 0);
    expect(totalAgrupado).toBe(totalBruto);
  });

  it('diferencial: somar os recortes por nivel reproduz o total sem filtro', () => {
    const niveis = [...new Set(REGISTROS.map((r) => r.grupoB))];
    const soma = niveis.reduce(
      (s, nivel) => s + filtrar(REGISTROS, { filtroB: nivel }).length, 0);
    expect(soma).toBe(REGISTROS.length);
  });
});
