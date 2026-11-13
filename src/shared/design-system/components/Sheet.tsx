import type { CSSProperties, ReactNode } from 'react';

import { pad, type Part } from '@/shared/catalog';
import { partsPage, sheet } from '@/shared/content';

import { cn } from '../cn';

/** Cover plate (07, peça 00): placa preta reta, quatro furos e dados gravados em mono. */
export function CoverPlate({
  label,
  title,
  meta,
  size = 'm',
  className,
}: {
  label: string;
  title: string;
  meta?: string;
  size?: 'l' | 'm' | 's';
  className?: string;
}) {
  const hole = 'absolute size-2 rounded-balloon bg-accent-on-ink';
  return (
    <div
      className={cn(
        'on-ink relative bg-bg-ink text-on-ink',
        size === 'l' ? 'px-8 py-5' : size === 'm' ? 'px-6 py-4' : 'px-4 py-3',
        className,
      )}
    >
      <span aria-hidden className={cn(hole, 'top-2 left-2')} />
      <span aria-hidden className={cn(hole, 'top-2 right-2')} />
      <span aria-hidden className={cn(hole, 'bottom-2 left-2')} />
      <span aria-hidden className={cn(hole, 'right-2 bottom-2')} />
      <p className="font-code text-mono font-medium text-accent-on-ink">{label}</p>
      <p className={cn('mt-1 code', size === 'l' ? 'text-h3' : 'font-sans text-body-l font-semibold tracking-normal')}>
        {title}
      </p>
      {meta && <p className="mt-1 font-code text-mono font-medium">{meta}</p>}
    </div>
  );
}

/**
 * Folha com moldura e grade de coordenadas A–H / 1–n (07: moldura de 20 px). Só a partir de 1024 px; abaixo,
 * só a moldura simples.
 */
export function SheetFrame({
  rows = 5,
  children,
  className,
}: {
  rows?: number;
  children: ReactNode;
  className?: string;
}) {
  const cols = sheet.coord;
  return (
    <div className={cn('relative border-2 border-line lg:p-8', className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {(['top-0', 'bottom-0'] as const).map((pos) => (
          <div key={pos} className={cn('absolute inset-x-8 flex h-8 items-center', pos)}>
            {cols.map((c, i) => (
              <span
                key={c}
                className={cn(
                  'flex h-full flex-1 items-center justify-center font-code text-mono',
                  i > 0 && 'border-l border-line',
                )}
              >
                {c}
              </span>
            ))}
          </div>
        ))}
        {(['left-0', 'right-0'] as const).map((pos) => (
          <div key={pos} className={cn('absolute inset-y-8 flex w-8 flex-col', pos)}>
            {Array.from({ length: rows }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'flex flex-1 items-center justify-center font-code text-mono',
                  i > 0 && 'border-t border-line',
                )}
              >
                {i + 1}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="relative lg:border-2 lg:border-line">{children}</div>
    </div>
  );
}

/** Lista de conjuntos ao lado do desenho (alternativa em texto). A linha ativa fica em branco. */
export function AssemblyList({
  parts,
  title,
  active,
  onActive,
  className,
}: {
  parts: Part[];
  title: string;
  active: number | null;
  onActive: (n: number) => void;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-code text-mono-l font-semibold">{title}</p>
      <ul
        className="mt-3 grid grid-cols-1 gap-x-8 sm:grid-flow-col sm:grid-cols-2 sm:[grid-template-rows:var(--rows)]"
        style={{ '--rows': `repeat(${Math.ceil(parts.length / 2)}, auto)` } as CSSProperties}
      >
        {parts.map((p) => (
          <li key={p.n}>
            <button
              type="button"
              aria-pressed={active === p.n}
              onMouseEnter={() => onActive(p.n)}
              onFocus={() => onActive(p.n)}
              onClick={() => onActive(p.n)}
              className={cn(
                'flex min-h-8 w-full items-center gap-4 px-1 text-left font-code text-mono-l font-medium transition-colors duration-(--motion-duration-highlight)',
                active === p.n && 'bg-highlight',
              )}
            >
              <span className="tabular-nums">{pad(p.n)}</span>
              {p.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Parts row (07): linha da lista de materiais. Highlight acende junto com o balão da mesma peça. */
export function PartsTable({
  rows,
  active,
  onActive,
  className,
}: {
  rows: Part[];
  active: number | null;
  onActive: (n: number) => void;
  className?: string;
}) {
  const h = partsPage.head;
  return (
    <table className={cn('w-full border-collapse text-left', className)}>
      <thead className="on-ink bg-bg-ink text-on-ink">
        <tr className="font-code text-mono-l font-medium">
          <th scope="col" className="w-16 px-4 py-3 font-medium">
            {h.part}
          </th>
          <th scope="col" className="px-4 py-3 font-medium">
            <span className="md:hidden">{h.itemSize}</span>
            <span className="hidden md:inline">{h.item}</span>
          </th>
          <th scope="col" className="w-16 px-4 py-3 font-medium">
            {h.qty}
          </th>
          <th scope="col" className="hidden px-4 py-3 font-medium md:table-cell">
            {h.size}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((p) => {
          const on = active === p.n;
          return (
            <tr
              key={p.n}
              className={cn(
                'border-b border-line transition-colors duration-(--motion-duration-highlight)',
                on && 'border-b-[3px] bg-surface-alt',
              )}
              onMouseEnter={() => onActive(p.n)}
            >
              <td className="px-4 py-3 align-top">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={partsPage.rowA11y(p.n, p.name)}
                  onFocus={() => onActive(p.n)}
                  onClick={() => onActive(p.n)}
                  className="min-h-8 min-w-8 font-code text-mono-l font-medium tabular-nums"
                >
                  {pad(p.n)}
                </button>
              </td>
              <td className="px-4 py-3 align-top text-body">
                {p.item}
                <span className="mt-1 block font-code text-mono md:hidden">{p.size}</span>
              </td>
              <td className="px-4 py-3 align-top font-code text-mono-l">{p.qty}</td>
              <td className="hidden px-4 py-3 align-top font-code text-mono-l md:table-cell">{p.size}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Price tag (07): célula de carimbo. Large para o conjunto; Small numa linha. */
export function PriceTag({
  label,
  price,
  sub,
  className,
}: {
  label: string;
  price: string;
  sub: string;
  className?: string;
}) {
  return (
    <div className={cn('border-2 border-line px-6 py-5', className)}>
      <p className="mono">{label}</p>
      <p className="mt-2 code text-price-l">{price}</p>
      <p className="mt-3 text-body text-text-soft">{sub}</p>
    </div>
  );
}
