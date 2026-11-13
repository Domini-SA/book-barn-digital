import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { productFor, SET, usd } from '@/shared/catalog';
import { checkout, sheet } from '@/shared/content';
import { Button, ButtonLink, CoverPlate, Eyebrow, ShortPage } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06, 7 estados). À esquerda, no esmalte: marca, produto, placa, total e a nota de entrega; à direita,
 * "Pay with card" no branco. O cartão é digitado na página hospedada da 2thx (Dominipay/Stripe Connect), então os
 * estados de campo do 06 (preenchendo, validação) ficam lá; aqui: pronto · processando (sem clique duplo) ·
 * recusado (?payment=declined) · erro de rede · sucesso = /thanks?ref=…  ?product= escolhe um manual ou o conjunto.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const product = productFor(search.get('product'));
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  if (!product) {
    return (
      <ShortPage>
        <ShortPage.Item as="h1" className="max-w-[48rem] code text-h1">
          {checkout.none.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-5 text-body-l">
          {checkout.none.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-8">
          <ButtonLink href="/manuals">{checkout.none.cta}</ButtonLink>
        </ShortPage.Item>
      </ShortPage>
    );
  }

  const total = usd(product.price, true);
  const isSet = product.slug === SET.slug;
  const m = product.manuals[0]!;
  const plate = isSet
    ? { label: checkout.setPlate, title: checkout.setPlateTitle, meta: checkout.setPlateMeta }
    : { label: sheet.plate(m.n), title: m.title, meta: sheet.plateMeta(m.pages, m.plans, m.parts) };
  const back = isSet ? '/' : `/manuals/${m.slug}`;

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, product.slug);
    try {
      window.location.assign(await startCheckout(product.slug, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="px-4 pt-6 pb-10 md:px-10 md:pt-14 lg:pr-16 lg:pl-[max(6rem,calc(50vw-39rem))]">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center mono">
            {checkout.brand}
          </Link>
          <Link href={back} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {checkout.back}
          </Link>
        </div>
        <p className="mt-6 code text-h2 md:mt-8 md:text-h1">{product.name}</p>
        <CoverPlate {...plate} className="mt-6 max-w-[19rem]" />
        <div className="mt-6 flex items-baseline justify-between gap-4 border-t-2 border-line pt-5 lg:max-w-[41rem]">
          <p className="font-semibold">{checkout.total}</p>
          <p className="code text-price-s">{total}</p>
        </div>
        <p className="mt-6 max-w-[26rem] text-body">{checkout.foot}</p>
      </div>

      <div className="bg-surface px-4 pt-8 pb-16 md:px-10 md:pt-14 lg:pr-[max(6rem,calc(50vw-39rem))] lg:pl-16">
        <div className="max-w-[28rem]">
          <Eyebrow className="normal-case">{checkout.secure}</Eyebrow>
          <h1 className="mt-4 code text-h1">{checkout.title}</h1>
          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.step, ease: easing.standard }}
              >
                <p className="mt-6 border-[3px] border-error px-4 py-3 text-body font-semibold text-error">{alert}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-6 text-body text-text-soft">{checkout.body}</p>
          <Button onClick={pay} loading={busy} className="mt-8 w-full">
            <span role={busy ? 'status' : undefined}>
              {busy ? checkout.processing : state === 'idle' ? checkout.pay(total) : checkout.retry(total)}
            </span>
          </Button>
          <p className="mt-5 text-body text-text-soft">{checkout.card}</p>
        </div>
      </div>
    </main>
  );
}
