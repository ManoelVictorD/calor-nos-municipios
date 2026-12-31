
import { describe, it, expect } from 'vitest';
import { filtrar, agrupar, serieTemporal, distribuicao, ordenar, paraCsv, celulaCsv, variacao, formatar } from '../src/lib/bi-core.js';
import { REGISTROS, KPIS_OFICIAIS } from '../src/lib/bi-dados.js';
describe('bi-core', () => {
  it('filtros cruzam grupo, categoria e busca', () => {
    const todos = filtrar(REGISTROS, {});
    expect(todos.length).toBe(REGISTROS.length);
    const grupo = REGISTROS[0].grupoA;
    expect(filtrar(REGISTROS, { filtroA: grupo }).every((r) => r.grupoA === grupo)).toBe(true);
    expect(filtrar(REGISTROS, { busca: 'zzz-inexistente' })).toEqual([]);
  });
  it('agrega, serie, distribuicao e ranking', () => {
    expect(agrupar(REGISTROS, 'grupoA').length).toBeGreaterThan(1);
    expect(serieTemporal(REGISTROS).length).toBeGreaterThan(1);
    expect(distribuicao(REGISTROS).length).toBeGreaterThan(1);
    expect(ordenar(REGISTROS, 'valor')[0].valor).toBeGreaterThanOrEqual(ordenar(REGISTROS, 'valor').at(-1).valor);
  });
  it('csv neutraliza formula e kpis oficiais tem fonte', () => {
    expect(celulaCsv('=1+1')).toContain("'=1+1");
    expect(paraCsv(REGISTROS.slice(0, 2)).split('\n')).toHaveLength(3);
    for (const kpi of KPIS_OFICIAIS) expect(kpi.fonte.length).toBeGreaterThan(10);
    expect(variacao(150, 100)).toBe(50);
    expect(variacao(10, 0)).toBeNull();
    expect(formatar(1234)).toContain('1');
  });
});
