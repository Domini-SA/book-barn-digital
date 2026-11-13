import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { buy, nav } from '@/shared/content';
import { ButtonLink, buttonVariants, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

// Nav (07). Desktop: marca, Manuals, Free parts list e o botão Outline com o preço do conjunto.
// Mobile: marca e Menu de 44 px; aberto, painel em tinta com três destinos e o botão On ink.
export function Nav() {
  const { path } = useLocation();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const link =
    'inline-flex min-h-11 items-center text-nav font-semibold underline-offset-[6px] decoration-2 hover:underline aria-[current=page]:underline';

  return (
    <header className="sticky top-0 z-50 border-b-2 border-line bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4 md:min-h-[4.5rem]')}>
        <Link href="/" aria-label={nav.home} className="inline-flex min-h-11 items-center code text-[1.5rem]">
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            <li>
              <Link href="/manuals" className={link} aria-current={path.startsWith('/manuals') ? 'page' : undefined}>
                {nav.manuals}
              </Link>
            </li>
            <li>
              <Link
                href="/parts-list"
                className={link}
                aria-current={path.startsWith('/parts-list') ? 'page' : undefined}
              >
                {nav.parts}
              </Link>
            </li>
            <li>
              <Link
                href="/barn-shelf"
                className={cn(buttonVariants.outline, 'inline-flex min-h-12 items-center px-6 text-nav font-semibold')}
                aria-current={path === '/barn-shelf' ? 'page' : undefined}
              >
                {nav.set}
              </Link>
            </li>
          </ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="inline-flex min-h-11 items-center gap-2 border-2 border-line px-3 text-nav font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(open ? null : path)}
        >
          <span aria-hidden className="relative block h-3 w-4">
            <span
              className={cn(
                'absolute inset-x-0 top-0 h-0.5 bg-ink transition-transform',
                open && 'translate-y-[5px] rotate-45',
              )}
            />
            <span className={cn('absolute inset-x-0 top-[5px] h-0.5 bg-ink', open && 'opacity-0')} />
            <span
              className={cn(
                'absolute inset-x-0 bottom-0 h-0.5 bg-ink transition-transform',
                open && '-translate-y-[5px] -rotate-45',
              )}
            />
          </span>
          {open ? nav.close : nav.menu}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="on-ink fixed inset-x-0 top-[calc(4rem+2px)] bottom-0 z-40 overflow-y-auto bg-bg-ink text-on-ink md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.highlight, ease: easing.standard }}
          >
            <div className={cn(container, 'flex flex-col pt-4 pb-10')}>
              <ul>
                {nav.mobile.map((it) => (
                  <li key={it.href} className="border-b border-line-on-ink/60">
                    <Link href={it.href} onClick={close} className="block py-4">
                      <span className="block code text-[1.75rem]">{it.label}</span>
                      <span className="mt-1 block font-code text-mono text-accent-on-ink">{it.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/checkout?product=barn-shelf" variant="onInk" className="mt-8" onClick={close}>
                {buy.set}
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
