import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, só no celular): aparece depois que o carimbo do herói sai da tela e some sobre o bloco de preço
 * e o rodapé. Tinta, "ALL SIX MANUALS / US$79" + "Buy the set" (On ink). `watch` = seletores que escondem a barra
 * enquanto visíveis ou abaixo da tela.
 */
export function StickyBuyBar({ watch, href = '/checkout?product=barn-shelf' }: { watch: string[]; href?: string }) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const key = watch.join(',');

  useEffect(() => {
    const [first, ...rest] = key.split(',');
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) =>
        visible.set(
          e.target,
          e.isIntersecting || (e.target === document.querySelector(first!) && e.boundingClientRect.top > 0),
        ),
      );
      setShow(![...visible.values()].some(Boolean));
    });
    [first!, ...rest, 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, [key]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="on-ink fixed inset-x-0 bottom-0 z-40 bg-bg-ink text-on-ink md:hidden"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.highlight, ease: easing.standard }}
        >
          <div className="flex items-center justify-between gap-4 px-4 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <p>
              <span className="block font-code text-mono font-medium text-accent-on-ink uppercase">
                {stickyBar.label}
              </span>
              <span className="block code text-price-s">{stickyBar.price}</span>
            </p>
            <ButtonLink href={href} variant="onInk" className="min-h-12 px-5">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
