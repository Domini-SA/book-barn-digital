import { describe, expect, it } from 'vitest';

import { library } from '@/shared/content';
import { manuals, SET } from '@/shared/catalog';

import { isEmail, ownedManuals } from './session';

describe('/access', () => {
  it('aceita só e-mail completo', () => {
    expect(isEmail(' sam@ridgefarm.net ')).toBe(true);
    expect(isEmail('sam@ridgefarm')).toBe(false);
    expect(isEmail('sam.ridgefarm.net')).toBe(false);
    expect(isEmail('s am@ridgefarm.net')).toBe(false);
    expect(isEmail('')).toBe(false);
  });

  it('o conjunto libera os seis; um manual libera só ele', () => {
    expect(ownedManuals([SET.slug])).toHaveLength(6);
    expect(ownedManuals(['tool-shed']).map((m) => m.slug)).toEqual(['tool-shed']);
    expect(ownedManuals(['nope'])).toEqual([]);
  });

  it('o ZIP do conjunto soma os seis arquivos (06: 34.8 MB)', () => {
    const mb = manuals.reduce((s, m) => s + m.sizeMb, 0).toFixed(1);
    expect(library.zip(mb)).toBe('Download all six (ZIP, 34.8 MB)');
  });

  it('aviso de arquivos em preparo por extenso (06: "Three files are")', () => {
    expect(library.preparingNote(3)).toMatch(/^Three files are still being prepared\./);
    expect(library.preparingNote(1)).toMatch(/^One file is still being prepared\./);
  });
});
