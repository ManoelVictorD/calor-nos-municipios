
import { describe, it, expect } from 'vitest';
import { avaliar, validarEntrada, formatarData } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
describe('calor municipios', () => {
  it('exemplo pede acao hoje', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.veredito).toBe('acao-hoje');
  });
  it('sem vulneravel monitora e validacao', () => {
    expect(avaliar({ ...EXEMPLO, populacaoVulneravel: 'nao', pontoHidratacao: 'sim' }).veredito).toBe('monitorar');
    expect(validarEntrada({}).length).toBeGreaterThan(0);
    expect(formatarData('2026-12-28')).toBe('28/12/2026');
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
  });
});
