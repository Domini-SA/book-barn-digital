// Sessão simulada no navegador. Na versão real, o link do e-mail traz um token assinado (24 h) e o servidor libera
// os downloads por link assinado do R2 (08); o webhook da 2thx grava os pedidos.
import { manuals, SET, type Manual } from '@/shared/catalog';

const KEY = 'bookbarn:access';

/** `products`: slugs comprados (um manual, ou o conjunto). */
export type Session = { email: string; products: string[]; since: string };

export function readSession(): Session | null {
  try {
    const s = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as Session | null;
    return s && typeof s.email === 'string' && Array.isArray(s.products) ? s : null;
  } catch {
    return null;
  }
}

export function writeSession(email: string, products: string[]) {
  try {
    const prev = readSession();
    const all = [...new Set([...(prev?.email === email ? prev.products : []), ...products])];
    window.localStorage.setItem(KEY, JSON.stringify({ email, products: all, since: new Date().toISOString() }));
  } catch {
    // navegação privada sem storage: a biblioteca abre só nesta visita
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignora
  }
}

/** Manuais na estante, na ordem do catálogo. O conjunto libera os seis. */
export function ownedManuals(products: string[]): Manual[] {
  if (products.includes(SET.slug)) return manuals;
  return manuals.filter((m) => products.includes(m.slug));
}

/** Validação simples do e-mail (07: Field/Error). */
export function isEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(raw.trim());
}
