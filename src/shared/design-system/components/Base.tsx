import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';

import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { cn } from '../cn';

// 07: 1440 margem 76 · 1024 margem 48 · 768 margem 32 · 390 margem 16.
export const container = 'mx-auto w-full max-w-[90rem] px-4 md:px-8 lg:px-12 xl:px-[4.75rem]';

export type Variant = 'primary' | 'onInk' | 'outline';

/*
 * Button (07): chapa cortada, sem raio, 56 px. Primary = tinta sobre esmalte; On ink = esmalte sobre tinta;
 * Outline = borda de tinta. Loading: anel parado + rótulo (o giro contínuo do 07 vira anel parado: nada em loop).
 */
const base =
  'inline-flex min-h-14 items-center justify-center gap-2.5 px-7 text-center font-sans text-button font-semibold whitespace-nowrap select-none transition-colors duration-(--motion-duration-press) disabled:pointer-events-none aria-disabled:pointer-events-none';

export const buttonVariants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-on-disabled',
  onInk: 'bg-secondary text-ink hover:bg-secondary-hover active:bg-bg disabled:bg-disabled disabled:text-on-disabled',
  outline:
    'border-2 border-line bg-transparent text-ink hover:bg-surface-alt active:bg-disabled disabled:border-disabled disabled:bg-disabled',
};

export function Ring({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-block size-4 shrink-0 rounded-balloon border-2 border-current border-r-transparent',
        className,
      )}
    />
  );
}

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, buttonVariants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Ring />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, buttonVariants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

/** Rótulo mono em caixa alta (Label/Mono). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mono', className)}>{children}</p>;
}

/** Fita zebrada (07): divisor, no máximo duas por página. */
export function Zebra({ className }: { className?: string }) {
  return <div aria-hidden className={cn('zebra w-full', className)} />;
}

/*
 * Field (07): rótulo sempre visível, borda de 2 px, 3 px em hover, foco e erro. Erro em texto, ligado por
 * aria-describedby.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-nav font-semibold">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-12 w-full border-2 bg-surface px-3.5 text-body text-ink outline-none placeholder:text-text-soft read-only:bg-disabled hover:border-[3px] hover:px-[13px] focus:border-[3px] focus:px-[13px]',
          error ? 'border-[3px] border-error px-[13px]' : 'border-line',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 text-body text-error">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-body text-text-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** FAQ item (07): pergunta em mono 24, alvo inteiro clicável, balão "+" que vira "−" cheio. */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b-2 border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-[5.5rem] w-full items-center justify-between gap-6 py-5 text-left code text-[1.25rem] leading-tight md:text-h3"
        >
          {q}
          <span
            aria-hidden
            className={cn(
              'relative inline-flex size-11 shrink-0 items-center justify-center rounded-balloon border-2 border-line transition-colors duration-(--motion-duration-highlight)',
              open ? 'bg-ink text-on-ink' : 'bg-surface text-ink',
            )}
          >
            <span className="absolute h-0.5 w-3 bg-current" />
            {!open && <span className="absolute h-3 w-0.5 bg-current" />}
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.highlight, ease: easing.standard }}
          >
            <p className="max-w-[46rem] pb-6 text-body">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  return (
    <div className={cn('border-t-2 border-line', className)}>
      {items.map((it, i) => (
        <FaqItem
          key={it.q}
          q={it.q}
          a={it.a}
          open={open.has(i)}
          onToggle={() =>
            setOpen((s) => {
              const next = new Set(s);
              if (next.has(i)) next.delete(i);
              else next.add(i);
              return next;
            })
          }
        />
      ))}
    </div>
  );
}
