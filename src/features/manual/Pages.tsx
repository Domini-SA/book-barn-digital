import { useState } from 'react';

import { PlateStack } from '@/features/home/Sections';
import { getManual, manuals, pad, PRICE_MANUAL, PRICE_SET, samplePdf, SET, usd } from '@/shared/catalog';
import { buy, home, manualPage, manualsPage, partsPage, setPage, sheet } from '@/shared/content';
import {
  ButtonLink,
  cn,
  container,
  CoverPlate,
  Drawing,
  Eyebrow,
  PartsTable,
  PriceTag,
  Reveal,
  ShortPage,
} from '@/shared/design-system';
import { Link } from '@/shared/router';
import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { ManualSheet } from './ManualSheet';

/** /manuals (04): o catálogo dos seis, cada um com desenho, placa, ficha e os dois caminhos. */
export function ManualsPage() {
  return (
    <main id="content" className={cn(container, 'pt-10 pb-20 md:pt-16 md:pb-28')}>
      <Eyebrow>{manualsPage.eyebrow}</Eyebrow>
      <h1 className="mt-4 code text-display">{manualsPage.title}</h1>
      <p className="mt-5 max-w-[40rem] text-body-l">{manualsPage.body}</p>
      <ul className="mt-12 grid gap-px border-2 border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {manuals.map((m, i) => (
          <Reveal as="li" key={m.slug} i={i % 3} className="flex flex-col bg-bg p-6">
            <Link href={`/manuals/${m.slug}`} className="group block">
              <Drawing
                name={m.drawing}
                label={sheet.drawingA11y(m.title, m.assemblies.length)}
                className="mx-auto h-56 [&_svg]:h-full [&_svg]:w-auto"
              />
              <CoverPlate
                label={sheet.plate(m.n)}
                title={m.title}
                meta={sheet.plateMeta(m.pages, m.plans, m.parts)}
                className="mt-6"
              />
            </Link>
            <p className="mt-4 flex-1 text-body">{m.summary}</p>
            <p className="mt-4 code text-price-s">{usd(PRICE_MANUAL)}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ButtonLink href={`/manuals/${m.slug}`}>{manualsPage.open}</ButtonLink>
              <Link
                href={`/parts-list/${m.slug}`}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                {manualsPage.parts}
              </Link>
            </div>
          </Reveal>
        ))}
      </ul>
    </main>
  );
}

/** /manuals/[slug] (04): a folha do manual, o aviso de segurança, a lista de materiais e os outros cinco. */
export function ManualPage({ slug }: { slug: string }) {
  const m = getManual(slug)!;
  const others = manuals.filter((o) => o.slug !== slug);
  return (
    <>
      <main id="content">
        <ManualSheet manual={m} mode="one" sheetNo={m.n} />
        <section
          aria-labelledby="bom-title"
          className={cn(container, 'grid gap-10 pb-16 md:pb-24 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]')}
        >
          <div>
            <div className="border-2 border-line p-5">
              <p className="mono">{manualPage.safetyTitle}</p>
              <p className="mt-2 text-body">{manualPage.safety}</p>
            </div>
          </div>
          <div>
            <h2 id="bom-title" className="code text-h2">
              {manualPage.partsTitle}
            </h2>
            <p className="mt-3 text-body">{partsPage.total(m.parts)}</p>
            <ButtonLink href={`/parts-list/${m.slug}`} variant="outline" className="mt-6">
              {manualPage.partsCta}
            </ButtonLink>
          </div>
        </section>
        <section aria-labelledby="others-title" className="bg-surface">
          <div className={cn(container, 'py-14 md:py-20')}>
            <h2 id="others-title" className="code text-h2">
              {manualPage.others}
            </h2>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/manuals/${o.slug}`} className="block">
                    <CoverPlate
                      label={sheet.plate(o.n)}
                      title={o.title}
                      meta={sheet.plateShort(o.pages, o.parts)}
                      size="s"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <StickyBuyBar watch={['#hero-block', 'footer']} href={`/checkout?product=${m.slug}`} />
    </>
  );
}

/** /parts-list (04): a amostra grátis por manual, sem e-mail. */
export function PartsIndexPage() {
  return (
    <ShortPage>
      <ShortPage.Item>
        <Eyebrow>{partsPage.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-4 max-w-[52rem] code text-display">
        {partsPage.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-5 max-w-[40rem] text-body-l">
        {partsPage.body}
      </ShortPage.Item>
      <ShortPage.Item as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {manuals.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/parts-list/${m.slug}`}
              className="flex items-center gap-4 border-2 border-line p-4 hover:bg-surface-alt"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-balloon border-2 border-line bg-surface font-code text-mono font-medium">
                {pad(m.n)}
              </span>
              <span>
                <span className="block code text-[1.25rem]">{m.title}</span>
                <span className="block font-code text-mono">{sheet.assemblies(m.assemblies.length, m.parts)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}

/** /parts-list/[manual] (04): a lista de materiais completa, ligada ao desenho, e o PDF da amostra. */
export function PartsPage({ slug }: { slug: string }) {
  const m = getManual(slug)!;
  const [active, setActive] = useState<number | null>(1);
  const parts = Object.fromEntries(m.assemblies.map((a) => [a.n, a.name]));
  return (
    <main id="content" className={cn(container, 'pt-10 pb-20 md:pt-16 md:pb-28')}>
      <div className="grid gap-10 border-2 border-line bg-surface p-5 md:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-12">
        <div>
          <Eyebrow>{partsPage.sheetEyebrow(m.n)}</Eyebrow>
          <h1 className="mt-4 code text-h2">{partsPage.sheetTitle(m.title)}</h1>
          <p className="mt-4 text-body text-text-soft">{home.sample.body}</p>
          <Drawing
            name={m.drawing}
            label={sheet.drawingA11y(m.title, m.assemblies.length)}
            parts={parts}
            active={active}
            onActive={setActive}
            draw
            className={cn('mt-8', m.drawing === 'coop' ? 'max-w-[24rem]' : 'max-w-[16rem]')}
          />
          <div className="mt-8 flex flex-col items-start gap-3">
            <ButtonLink href={`/checkout?product=${m.slug}`}>{buy.one(usd(PRICE_MANUAL))}</ButtonLink>
            <a
              href={samplePdf(m.slug)}
              download
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
            >
              {partsPage.pdf}
            </a>
          </div>
        </div>
        <div>
          <PartsTable rows={m.assemblies} active={active} onActive={setActive} />
          <p className="mt-2 font-code text-mono">{partsPage.total(m.parts)}</p>
        </div>
      </div>
    </main>
  );
}

/** /barn-shelf (04): o conjunto dos seis. */
export function SetPage() {
  return (
    <main
      id="content"
      className={cn(container, 'grid items-center gap-12 pt-10 pb-20 md:pt-16 md:pb-28 lg:grid-cols-2 lg:gap-16')}
    >
      <div className="order-2 lg:order-1">
        <PlateStack />
      </div>
      <div className="order-1 lg:order-2">
        <Eyebrow>{setPage.eyebrow}</Eyebrow>
        <h1 className="mt-4 code text-display">{setPage.title}</h1>
        <p className="mt-5 max-w-[34rem] text-body-l">{setPage.body}</p>
        <PriceTag {...home.price.tag} className="mt-8 max-w-[30rem]" />
        <ul className="mt-6">
          {home.price.list.map((l) => (
            <li key={l} className="py-1 text-body-l">
              — {l}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/checkout?product=${SET.slug}`}>{buy.set}</ButtonLink>
          <ButtonLink href="/manuals" variant="outline">
            {buy.choose}
          </ButtonLink>
        </div>
        <p className="sr-only">{usd(PRICE_SET)}</p>
      </div>
    </main>
  );
}
