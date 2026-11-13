import { useState } from 'react';

import { PRICE_MANUAL, PRICE_SET, SET, usd, type Manual } from '@/shared/catalog';
import { buy, sheet } from '@/shared/content';
import { AssemblyList, ButtonLink, cn, container, CoverPlate, Drawing, SheetFrame } from '@/shared/design-system';
import { Link } from '@/shared/router';

/*
 * Folha do manual (06, herói): moldura com coordenadas, o desenho em vista explodida com a placa 00 em cima, a lista
 * de conjuntos e o carimbo (título, preço e o único botão). O carimbo vem antes do desenho no DOM (07: ordem de
 * leitura). Hover ou foco num balão acende a linha da lista, e o inverso.
 *  - `mode="set"`: herói da home — botão "Get all six" e "or this manual alone";
 *  - `mode="one"`: página do manual — botão "Buy this manual" e "or all six".
 */
export function ManualSheet({ manual: m, mode, sheetNo }: { manual: Manual; mode: 'set' | 'one'; sheetNo: number }) {
  const [active, setActive] = useState<number | null>(m.slug === 'chicken-coop' ? 5 : 1);
  const parts = Object.fromEntries(m.assemblies.map((a) => [a.n, a.name]));
  const primary =
    mode === 'set'
      ? { href: `/checkout?product=${SET.slug}`, label: buy.set }
      : { href: `/checkout?product=${m.slug}`, label: buy.one(usd(PRICE_MANUAL)) };
  const alt =
    mode === 'set'
      ? { href: `/checkout?product=${m.slug}`, label: buy.alone }
      : { href: `/checkout?product=${SET.slug}`, label: buy.orSet };

  return (
    <section aria-labelledby="sheet-title" className={cn(container, 'pt-4 pb-12 md:pt-6 md:pb-16')}>
      <SheetFrame>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)]">
          {/* Carimbo (primeiro no DOM) */}
          <div
            id="hero-block"
            className="order-2 border-t-2 border-line lg:order-none lg:col-start-2 lg:row-start-2 lg:self-end lg:border-l-2"
          >
            <div className="flex justify-between gap-4 border-b-2 border-line px-4 py-3 font-code text-mono font-medium uppercase md:px-5">
              <span>{sheet.number(sheetNo)}</span>
              <span className="hidden sm:inline">{sheet.manual(m.n, m.scale)}</span>
              <span className="sm:hidden">{sheet.scale(m.scale)}</span>
            </div>
            <div className="border-b-2 border-line px-4 py-5 md:px-5">
              <h1 id="sheet-title" className="code text-h1">
                {m.headline}
              </h1>
              <p className="mt-4 text-body-l">{m.summary}</p>
            </div>
            <ul className="hidden grid-cols-4 border-b-2 border-line px-5 py-3 font-code text-mono font-medium uppercase sm:grid">
              {sheet.specs(m.pages, m.plans, m.parts).map((s, i) => (
                <li key={s} className={cn(i === 3 && 'text-right')}>
                  {s}
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 border-b-2 border-line px-4 py-4 sm:flex-row sm:items-center sm:gap-5 md:px-5">
              <ButtonLink href={primary.href} id="hero-buy">
                {primary.label}
              </ButtonLink>
              <Link
                href={alt.href}
                className="inline-flex min-h-11 items-center text-body-l underline-offset-4 hover:underline"
              >
                {alt.label}
              </Link>
            </div>
            <p className="px-4 py-3 font-code text-mono md:px-5">{sheet.note}</p>
          </div>

          {/* Desenho com a placa 00 */}
          <div className="relative order-1 px-4 pt-4 pb-3 md:px-8 md:pt-6 md:pb-4 lg:order-none lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:pt-16 lg:pb-10">
            <div className="relative z-10 mx-auto w-fit lg:absolute lg:top-6 lg:left-[24%] lg:mx-0">
              <span
                aria-hidden
                className="absolute -top-4 -left-4 z-10 inline-flex size-9 items-center justify-center rounded-balloon border-2 border-line bg-surface font-code text-mono font-medium"
              >
                00
              </span>
              <CoverPlate
                label={sheet.plate(m.n)}
                title={m.title}
                meta={sheet.plateMeta(m.pages, m.plans, m.parts)}
                size="l"
              />
            </div>
            <Drawing
              name={m.drawing}
              label={sheet.drawingA11y(m.title, m.assemblies.length)}
              parts={parts}
              active={active}
              onActive={setActive}
              draw
              className={cn(
                'mx-auto mt-2 max-md:max-w-[13rem] md:mt-6 lg:mt-24',
                m.slug === 'chicken-coop' ? 'max-w-[44rem]' : 'max-w-[30rem]',
              )}
            />
          </div>

          {/* Lista de conjuntos (alternativa em texto do desenho) */}
          <AssemblyList
            parts={m.assemblies}
            title={sheet.assemblies(m.assemblies.length, m.parts)}
            active={active}
            onActive={setActive}
            className="order-3 border-t-2 border-line px-4 py-5 md:px-5 lg:order-none lg:col-start-2 lg:row-start-1 lg:self-end lg:border-t-0 lg:pb-8"
          />
        </div>
      </SheetFrame>
      <p className="sr-only">{usd(PRICE_SET)}</p>
    </section>
  );
}
