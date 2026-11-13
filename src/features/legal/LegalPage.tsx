import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Páginas legais (/refund, /privacy, /terms): blocos de carimbo, um por seção. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path}>
      <ShortPage.Item>
        <Eyebrow>{doc.updated}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-4 max-w-[56rem] code text-h1">
        {doc.title}
      </ShortPage.Item>
      <div className="mt-10 max-w-[48rem] border-2 border-line bg-surface">
        {doc.sections.map((s, i) => (
          <motion.section
            key={s.h}
            variants={cascadeItem}
            className="grid gap-2 border-line p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 [&:not(:first-child)]:border-t-2"
          >
            <h2 className="mono">
              {String(i + 1).padStart(2, '0')} · {s.h}
            </h2>
            <p className="text-body">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="mt-6 flex max-w-[48rem] flex-wrap gap-x-8">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            {d.title}
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
