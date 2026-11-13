/*
 * Os seis manuais e o conjunto The Barn Shelf. Os dados ficam em src/content/catalog.json (08: textos e preços em
 * arquivos do repositório). O site lê daqui; server/checkout.mjs lê o mesmo arquivo para cobrar.
 * Títulos, páginas, plantas e peças vêm do 01; FICTÍCIO: os nomes dos conjuntos além do galinheiro, as listas de
 * materiais, escalas e tamanhos de arquivo (09: lista de obras e produção dos PDFs em aberto).
 */
import data from '@/content/catalog.json';

export type Part = { n: number; name: string; item: string; qty: number; size: string };
export type Manual = {
  slug: string;
  n: number;
  drawing: string;
  title: string;
  task: string;
  headline: string;
  summary: string;
  pages: number;
  plans: number;
  parts: number;
  scale: string;
  sizeMb: number;
  assemblies: Part[];
  sampleRows: number[];
};

type Raw = Omit<Manual, 'assemblies'> & { assemblies: [string, string, number, string][] };

export const PRICE_MANUAL = data.pricePerManual;
export const PRICE_SET = data.setPrice;
export const SET = data.set;

export const manuals: Manual[] = (data.manuals as Raw[]).map((m) => ({
  ...m,
  assemblies: m.assemblies.map(([name, item, qty, size], i) => ({ n: i + 1, name, item, qty, size })),
}));

const bySlug = new Map(manuals.map((m) => [m.slug, m]));
export const getManual = (slug: string) => bySlug.get(slug);

/** "01", "05": numeração única com dois dígitos (09). */
export const pad = (n: number) => String(n).padStart(2, '0');
export const usd = (n: number, cents = false) => `US$${cents ? n.toFixed(2) : n}`;
export const samplePdf = (slug: string) => `/samples/${slug}-parts-list.pdf`;

/** Produto do checkout: um manual pelo slug, ou o conjunto. */
export type Product = { slug: string; name: string; price: number; manuals: Manual[] };
export function productFor(slug: string | null): Product | null {
  if (slug === SET.slug) return { slug, name: SET.name, price: PRICE_SET, manuals };
  const m = slug ? getManual(slug) : undefined;
  return m ? { slug: m.slug, name: m.title, price: PRICE_MANUAL, manuals: [m] } : null;
}
