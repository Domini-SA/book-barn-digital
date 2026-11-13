// O browser só manda o produto e a referência do pedido: preço e credenciais ficam no servidor (server/checkout.mjs).
export const ORDER_KEY = 'bookbarn:order';

export type CheckoutResponse = { status?: string; checkout_url?: string; message?: string };
export type SavedOrder = { id: string; product: string; at: string };

export const newOrderRef = (now = Date.now(), rand = Math.random()) =>
  `BB-${now.toString(36).toUpperCase()}-${Math.floor(100 + rand * 900)}`;

export async function startCheckout(product: string, ref: string, fetcher: typeof fetch = fetch): Promise<string> {
  const res = await fetcher('/api/checkout', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ product, ref }),
  });
  const data = (await res.json().catch(() => ({}))) as CheckoutResponse;
  if (!res.ok || !data.checkout_url) throw new Error(data.message ?? 'checkout_unavailable');
  return data.checkout_url;
}

export function saveOrder(ref: string, product: string) {
  try {
    const order: SavedOrder = { id: ref, product, at: new Date().toISOString() };
    window.sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
  } catch {
    // navegação privada sem storage: a referência volta na URL de retorno (?ref=)
  }
}

export function readOrder(): SavedOrder | null {
  try {
    const o = JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? 'null') as SavedOrder | null;
    return o && typeof o.id === 'string' ? o : null;
  } catch {
    return null;
  }
}
