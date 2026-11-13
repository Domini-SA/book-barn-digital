import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { manuals } from './catalog';
import { calloutNumbers, prepareSvg } from './drawings';

const read = (name: string) => readFileSync(new URL(`../assets/drawings/${name}.svg`, import.meta.url), 'utf8');

describe('vistas explodidas', () => {
  it('cada manual tem desenho, e os balões batem com a lista de conjuntos (numeração única, 09)', () => {
    for (const m of manuals) {
      const nums = calloutNumbers(read(m.drawing)).sort((a, b) => a - b);
      expect(nums).toEqual(m.assemblies.map((a) => a.n));
    }
  });

  it('o 05 do galinheiro é sempre "Side wall, east" (09)', () => {
    expect(manuals[0]!.assemblies[4]!.name).toBe('Side wall, east');
  });

  it('prepara o SVG: sem cor fixa, ids com prefixo, máscaras brancas e balões marcados', () => {
    const out = prepareSvg(read('coop'), 'x1');
    expect(out).not.toMatch(/#14160A|#859F04/i);
    expect(out).toMatch(/<mask[^>]*fill="white"/);
    expect(out).toMatch(/url\(#x1-path-/);
    expect(out).not.toMatch(/\sid="(?!x1-)/);
    expect(out.match(/class="callout"/g)).toHaveLength(14);
    expect(out).not.toMatch(/<svg[^>]*\swidth=/);
  });
});
