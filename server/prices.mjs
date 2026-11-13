// Preço autoritativo, lido do mesmo src/content/catalog.json que o site usa. O valor vindo do browser é ignorado.
// Ao mudar preço: só o catalog.json (pricePerManual / setPrice).
import { readFileSync } from 'node:fs';

const catalog = JSON.parse(readFileSync(new URL('../src/content/catalog.json', import.meta.url), 'utf8'));

const PRICES = new Map([
  [catalog.set.slug, catalog.setPrice],
  ...catalog.manuals.map((m) => [m.slug, catalog.pricePerManual]),
]);

/** US$ de um produto (um manual ou o conjunto), ou null se o produto não existe. */
export const priceFor = (product) => PRICES.get(String(product)) ?? null;
