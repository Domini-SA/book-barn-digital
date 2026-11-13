import { useEffect, useId, useMemo, useRef } from 'react';

import { DRAWINGS, prepareSvg } from '@/shared/drawings';

import { cn } from '../cn';

/*
 * Exploded view (07): o desenho original do Figma, inline. Com `parts`, os balões viram alvos de teclado e ponteiro:
 * hover ou foco num número acende o balão (e a linha da lista, via onActive) em 150 ms; o inverso vem de `active`.
 * Sem `parts`, é uma imagem com texto alternativo. `draw` faz os traços se desenharem uma vez.
 */
export function Drawing({
  name,
  label,
  parts,
  active = null,
  onActive,
  draw = false,
  className,
}: {
  name: string;
  /** Texto alternativo do desenho (07: cada vista explodida tem alternativa em texto). */
  label: string;
  /** Nome de cada peça pelo número do balão; liga os balões. */
  parts?: Record<number, string>;
  active?: number | null;
  onActive?: (n: number) => void;
  draw?: boolean;
  className?: string;
}) {
  const id = useId().replace(/[^A-Za-z0-9]/g, '');
  const box = useRef<HTMLDivElement>(null);
  const html = useMemo(() => prepareSvg(DRAWINGS[name] ?? '', `${name}-${id}`), [name, id]);
  const interactive = Boolean(parts);
  const handler = useRef(onActive);
  useEffect(() => {
    handler.current = onActive;
  }, [onActive]);

  // Liga os balões uma vez por desenho.
  useEffect(() => {
    const root = box.current;
    if (!root || !parts) return;
    const cleanups: (() => void)[] = [];
    root.querySelectorAll<SVGGElement>('g.callout').forEach((g) => {
      const n = Number(g.textContent?.trim());
      if (!n) return;
      g.dataset.part = String(n);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Part ${String(n).padStart(2, '0')}: ${parts[n] ?? ''}`);
      const on = () => handler.current?.(n);
      g.addEventListener('mouseenter', on);
      g.addEventListener('focus', on);
      g.addEventListener('click', on);
      cleanups.push(() => {
        g.removeEventListener('mouseenter', on);
        g.removeEventListener('focus', on);
        g.removeEventListener('click', on);
      });
    });
    return () => cleanups.forEach((c) => c());
  }, [html, parts]);

  // Acende o balão ativo.
  useEffect(() => {
    box.current?.querySelectorAll<SVGGElement>('g.callout').forEach((g) => {
      const on = Number(g.dataset.part || g.textContent?.trim()) === active;
      g.classList.toggle('is-on', on);
      if (interactive) g.setAttribute('aria-pressed', String(on));
    });
  }, [active, html, interactive]);

  return (
    <div
      ref={box}
      role={interactive ? 'group' : 'img'}
      aria-label={label}
      className={cn('dw [&_svg]:block [&_svg]:h-auto [&_svg]:w-full', draw && 'draw', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
