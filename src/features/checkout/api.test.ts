import { describe, expect, it, vi } from 'vitest';

import { manuals, PRICE_MANUAL, PRICE_SET, productFor, SET } from '@/shared/catalog';

import { priceFor } from '../../../server/prices.mjs';
import { newOrderRef, startCheckout } from './api';

describe('checkout api', () => {
  it('gera a referência do pedido com o prefixo BB-', () => {
    expect(newOrderRef(1_700_000_000_000, 0.5)).toMatch(/^BB-[0-9A-Z]+-\d{3}$/);
  });

  it('manda só o produto e a referência (nunca o preço) e devolve o checkout_url', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ checkout_url: 'https://pay.test/x' })));
    const url = await startCheckout(SET.slug, 'BB-1', fetcher as unknown as typeof fetch);
    expect(url).toBe('https://pay.test/x');
    const body = JSON.parse((fetcher.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body).toEqual({ product: SET.slug, ref: 'BB-1' });
  });

  it('falha quando o servidor não está configurado (503)', async () => {
    const fetcher = vi.fn(async () => new Response(JSON.stringify({ code: 'not_configured' }), { status: 503 }));
    await expect(startCheckout(SET.slug, 'BB-1', fetcher as unknown as typeof fetch)).rejects.toThrow();
  });
});

describe('preço do servidor = preço do site (mesmo catalog.json)', () => {
  it('conjunto e cada manual', () => {
    expect(priceFor(SET.slug)).toBe(PRICE_SET);
    for (const m of manuals) expect(priceFor(m.slug)).toBe(PRICE_MANUAL);
  });
  it('produto desconhecido não tem preço', () => {
    expect(priceFor('free-stuff')).toBeNull();
    expect(priceFor('__proto__')).toBeNull();
    expect(productFor('free-stuff')).toBeNull();
  });
});
