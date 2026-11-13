import { useEffect } from 'react';

import { readSession, writeSession } from '@/features/access/session';
import { readOrder } from '@/features/checkout/api';
import { productFor, SET, usd } from '@/shared/catalog';
import { DEMO_EMAIL, sheet, thanks } from '@/shared/content';
import { ButtonLink, CoverPlate, Eyebrow, ShortPage } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

/*
 * /thanks (folha 10): recibo e o caminho para a biblioteca. Só afirma pagamento quando o provedor devolve a
 * referência (?ref=) do pedido salvo neste navegador; a liberação real vem do webhook. Sem ref: "No receipt on this
 * sheet." Demonstração: /thanks?ref=BB-DEMO (o conjunto).
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const order = readOrder();
  const demo = ref === 'BB-DEMO';
  const paid = Boolean(ref && (demo || order?.id === ref));
  const product = productFor(demo ? SET.slug : (order?.product ?? null));

  // Pagamento confirmado: a biblioteca abre neste navegador (simulação do link assinado).
  useEffect(() => {
    if (paid && product) writeSession(readSession()?.email ?? DEMO_EMAIL, [product.slug]);
  }, [paid, product]);

  if (!paid || !product) {
    return (
      <ShortPage>
        <ShortPage.Item>
          <Eyebrow>{thanks.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-4 max-w-[48rem] code text-h1">
          {thanks.none.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-6 max-w-[38rem] text-body-l">
          <span role="status">{thanks.none.body}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-8">
          <ButtonLink href="/access">{thanks.none.cta}</ButtonLink>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  const isSet = product.slug === SET.slug;
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{thanks.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-4 max-w-[52rem] code text-h1">
        {isSet ? thanks.titleSet : thanks.titleOne(product.name)}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 font-code text-mono-l font-medium">
        {thanks.order(ref!, usd(product.price, true))}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-6 max-w-[38rem] text-body-l">
        <span role="status">{thanks.body}</span>
      </ShortPage.Item>
      <ShortPage.Item className="mt-8">
        <ButtonLink href="/access">{thanks.cta}</ButtonLink>
      </ShortPage.Item>
      <ShortPage.Item as="ul" className="mt-14 grid max-w-[64rem] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {product.manuals.map((m) => (
          <li key={m.slug}>
            <CoverPlate label={sheet.plate(m.n)} title={m.title} size="s" />
          </li>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
