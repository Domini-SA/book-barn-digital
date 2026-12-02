import { useState, type CSSProperties } from 'react';

import coopImg from '@/assets/photos/coop-hens.jpg';
import glovesImg from '@/assets/photos/gloves-marking-lumber.jpg';
import bedsImg from '@/assets/photos/raised-beds.jpg';
import tapeImg from '@/assets/photos/tape-measure-feet.jpg';

import { getManual, manuals, pad, PRICE_MANUAL, SET, usd } from '@/shared/catalog';
import { buy, faqs, home, sheet } from '@/shared/content';
import {
  ButtonLink,
  cn,
  container,
  CoverPlate,
  Drawing,
  Eyebrow,
  FaqList,
  PartsTable,
  Photo,
  PriceTag,
  Reveal,
  Zebra,
} from '@/shared/design-system';
import { Link } from '@/shared/router';

/*
 * Folha 02 (06): as seis obras em vista explodida, cada uma em escala e posição próprias (nunca em fileira).
 * ≥1024: grade de 12 colunas desencontrada; 768: duas colunas desalinhadas; <768: uma coluna alternando lado.
 */
const PLACE = [
  'lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:-mt-40', // coop, ao lado do título
  'lg:col-span-4 lg:col-start-1 lg:row-start-2', // beds
  'lg:col-span-3 lg:col-start-6 lg:row-start-2 lg:mt-10', // cistern
  'lg:col-span-3 lg:col-start-10 lg:row-start-2 lg:mt-36', // fence
  'lg:col-span-4 lg:col-start-2 lg:row-start-3 lg:mt-4', // shed
  'lg:col-span-4 lg:col-start-8 lg:row-start-3 lg:mt-20', // cellar
];
const WIDTH: Record<string, string> = {
  coop: 'max-w-[28rem]',
  beds: 'max-w-[18rem]',
  cistern: 'max-w-[11rem]',
  fence: 'max-w-[13rem]',
  shed: 'max-w-[17rem]',
  cellar: 'max-w-[18rem]',
};

export function Shelf() {
  return (
    <section aria-labelledby="shelf-title" className={cn(container, 'pb-16 md:pb-24')}>
      <div className="border-x-2 border-b-2 border-line px-4 pt-12 pb-16 md:px-10 lg:px-16 lg:pt-20">
        <div className="grid gap-y-14 md:grid-cols-2 md:gap-x-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-12">
          <Reveal className="md:col-span-2 lg:col-span-6 lg:row-start-1">
            <Eyebrow>{home.shelf.eyebrow}</Eyebrow>
            <h2 id="shelf-title" className="mt-4 code text-display">
              {home.shelf.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-[34rem] text-body-l">{home.shelf.body}</p>
            <Photo
              src={bedsImg}
              alt={home.photos.beds.alt}
              caption={home.photos.beds.caption}
              width={1024}
              height={683}
              className="mt-10 max-w-[34rem]"
              imgClassName="aspect-[3/2] object-[center_60%]"
            />
          </Reveal>
          {manuals.map((m, i) => (
            <Reveal
              key={m.slug}
              i={i % 3}
              className={cn(
                PLACE[i],
                i % 2 === 1 ? 'max-md:pr-[18%]' : 'max-md:pl-[18%]',
                i % 2 === 1 && 'md:mt-16 lg:mt-0',
              )}
            >
              <Link href={`/manuals/${m.slug}`} className="group block">
                <Drawing
                  name={m.drawing}
                  label={sheet.drawingA11y(m.title, m.assemblies.length)}
                  className={cn('mx-auto', WIDTH[m.drawing])}
                />
                <span className="mt-4 block">
                  <span className="block mono">{sheet.plate(m.n)}</span>
                  <span className="mt-1 block code text-h3 underline-offset-4 group-hover:underline">{m.title}</span>
                  <span className="mt-1 block font-code text-mono">{home.shelf.meta(m.pages, m.plans, m.parts)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Amostra da lista de materiais (06): mesma numeração do desenho; balão e linha acendem juntos. */
export function SampleList() {
  const m = getManual('chicken-coop')!;
  const [active, setActive] = useState<number | null>(5);
  const rows = m.assemblies.filter((a) => m.sampleRows.includes(a.n));
  const hidden = m.assemblies.filter((a) => !m.sampleRows.includes(a.n)).map((a) => a.n);
  const parts = Object.fromEntries(m.assemblies.map((a) => [a.n, a.name]));
  return (
    <section aria-labelledby="sample-title" className={cn(container, 'pb-16 md:pb-24')} id="sample">
      <div className="grid gap-10 border-2 border-line bg-surface p-5 md:p-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] lg:gap-12">
        <Reveal>
          <Eyebrow>{home.sample.eyebrow}</Eyebrow>
          <h2 id="sample-title" className="mt-4 code text-h2">
            {home.sample.title}
          </h2>
          <p className="mt-4 text-body text-text-soft">
            <span className="max-md:hidden">{home.sample.body}</span>
            <span className="md:hidden">{home.sample.bodyTouch}</span>
          </p>
          <Drawing
            name={m.drawing}
            label={sheet.drawingA11y(m.title, m.assemblies.length)}
            parts={parts}
            active={active}
            onActive={setActive}
            className="mt-8 max-w-[18rem]"
          />
          <ButtonLink href={`/parts-list/${m.slug}`} variant="outline" className="mt-8">
            {home.sample.cta}
          </ButtonLink>
        </Reveal>
        <Reveal i={1}>
          <PartsTable rows={rows} active={active} onActive={setActive} />
          <p className="mt-2 font-code text-mono">{home.sample.rest(hidden[0]!, hidden.at(-1)!, m.parts)}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Detalhe A — dobradiça (vetor próprio, no traço do 07). */
function HingeDetail() {
  return (
    <figure className="mx-auto max-w-[22rem] text-accent-on-ink">
      <svg
        viewBox="0 0 360 360"
        role="img"
        aria-label={home.notes.detailA11y}
        className="w-full"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="180" cy="180" r="176" strokeWidth="2" />
        <rect x="68" y="118" width="100" height="120" strokeWidth="2" />
        <rect x="192" y="118" width="100" height="120" strokeWidth="2" />
        <rect x="168" y="108" width="24" height="140" strokeWidth="2" />
        {[
          [98, 148],
          [98, 208],
          [262, 148],
          [262, 208],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" strokeWidth="2" />
        ))}
        <path d="M30 290h300" strokeWidth="1.5" strokeDasharray="6 5" />
        <path d="M68 280v20M292 280v20" strokeWidth="2" />
        <text
          x="180"
          y="318"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          fontFamily="Google Sans Code"
          fontSize="16"
          fontWeight="500"
        >
          {home.notes.dim}
        </text>
      </svg>
      <figcaption className="mt-6 text-center font-code text-mono font-medium uppercase">
        {home.notes.detail}
      </figcaption>
    </figure>
  );
}

/** Notas gerais (06): para quem é, em tinta, com a foto da trena e o detalhe A. */
export function Notes() {
  return (
    <section aria-labelledby="notes-title" className="on-ink bg-bg-ink text-on-ink">
      <div
        className={cn(
          container,
          'grid items-center gap-12 py-16 md:py-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]',
        )}
      >
        <Reveal>
          <Eyebrow className="text-accent-on-ink">{home.notes.eyebrow}</Eyebrow>
          <h2 id="notes-title" className="mt-4 max-w-[40rem] code text-display">
            {home.notes.title}
          </h2>
          <p className="mt-8 max-w-[38rem] text-body-l">{home.notes.yes}</p>
          <p className="mt-5 max-w-[38rem] text-body-l">{home.notes.no}</p>
          <Photo
            src={tapeImg}
            alt={home.photos.tape.alt}
            caption={home.photos.tape.caption}
            width={1024}
            height={683}
            className="mt-10 max-w-[38rem]"
            imgClassName="aspect-[2/1] object-[30%_55%]"
          />
        </Reveal>
        <Reveal i={1}>
          <HingeDetail />
        </Reveal>
      </div>
    </section>
  );
}

/** Aviso de segurança entre fitas zebradas (09: aviso no site e nos PDFs, sem promessa de resultado), com foto de mãos de luva. */
export function Safety() {
  return (
    <section aria-labelledby="safety-title">
      <Zebra />
      <div
        className={cn(
          container,
          'grid gap-8 py-16 md:py-24 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16',
        )}
      >
        <Reveal>
          <Eyebrow>{home.safety.eyebrow}</Eyebrow>
          <h2 id="safety-title" className="mt-4 code text-h2">
            {home.safety.title}
          </h2>
          <Photo
            src={glovesImg}
            alt={home.photos.gloves.alt}
            caption={home.photos.gloves.caption}
            width={1024}
            height={683}
            className="mt-8 max-w-[30rem]"
            imgClassName="aspect-[4/3] object-[60%_center]"
          />
        </Reveal>
        <Reveal i={1}>
          <p className="max-w-[44rem] text-body-l">{home.safety.body}</p>
        </Reveal>
      </div>
      <Zebra />
    </section>
  );
}

/** Pilha explodida das seis placas de capa, com o balão de cada uma. */
export function PlateStack({ className }: { className?: string }) {
  return (
    <ol className={cn('relative', className)}>
      {manuals.map((m, i) => (
        <li
          key={m.slug}
          className="relative mb-[-0.5rem] ml-[calc(var(--i)*4%)] flex items-center gap-3 sm:ml-[calc(var(--i)*9%)] sm:gap-5"
          style={{ '--i': i } as CSSProperties}
        >
          <CoverPlate
            label={sheet.plate(m.n)}
            title={m.title}
            meta={sheet.plateShort(m.pages, m.parts)}
            className="w-[12rem] shrink-0 sm:w-[13.5rem]"
          />
          <span
            aria-hidden
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-balloon border-2 border-line bg-surface font-code text-mono font-medium"
          >
            {pad(m.n)}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Preço (06): placas em pilha explodida, "All six manuals, one price." e os dois caminhos de compra. */
export function Price() {
  return (
    <section id="price" aria-labelledby="price-title" className="bg-surface">
      <div className={cn(container, 'grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-16')}>
        <Reveal className="order-2 lg:order-1">
          <PlateStack />
        </Reveal>
        <Reveal i={1} className="order-1 lg:order-2">
          <Eyebrow>{home.price.eyebrow}</Eyebrow>
          <h2 id="price-title" className="mt-4 code text-display">
            {home.price.title}
          </h2>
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
          <p className="sr-only">{usd(PRICE_MANUAL)}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Bloco de revisão do reembolso (06): REV R1 · WINDOW 14 days · REFUND. */
export function Refund() {
  const r = home.refund;
  return (
    <section aria-label={r.label} className={cn(container, 'py-12 md:py-16')}>
      <Reveal className="ml-auto grid max-w-[56rem] border-2 border-line sm:grid-cols-[auto_auto_minmax(0,1fr)]">
        <div className="border-b-2 border-line p-5 sm:border-r-2 sm:border-b-0">
          <p className="mono">{r.rev}</p>
          <p className="mt-2 code text-h3">{r.revValue}</p>
        </div>
        <div className="border-b-2 border-line p-5 sm:border-r-2 sm:border-b-0">
          <p className="mono">{r.window}</p>
          <p className="mt-2 code text-h3">{r.windowValue}</p>
        </div>
        <div className="p-5">
          <p className="mono">{r.label}</p>
          <p className="mt-2 text-body-l">{r.body}</p>
        </div>
      </Reveal>
    </section>
  );
}

/** Perguntas (06): "Asked on the build site." com a foto de um galinheiro em uso. */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className={cn(container, 'grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16')}
    >
      <Reveal>
        <Eyebrow>{home.faq.eyebrow}</Eyebrow>
        <h2 id="faq-title" className="mt-4 code text-h2">
          {home.faq.title}
        </h2>
        <Photo
          src={coopImg}
          alt={home.photos.coop.alt}
          caption={home.photos.coop.caption}
          width={1024}
          height={704}
          className="mt-10 max-w-[30rem]"
          imgClassName="aspect-[4/3] object-[70%_center]"
        />
      </Reveal>
      <Reveal i={1}>
        <FaqList items={faqs} />
      </Reveal>
    </section>
  );
}
