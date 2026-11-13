import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform (os traços usam stroke-dashoffset no CSS).
export const duration = {
  press: 0.1,
  highlight: 0.15, // número e linha da lista se acendem
  step: 0.4, // passo de montagem no mobile
  draw: 0.9, // traços se desenham uma vez
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  draw: [0.65, 0, 0.35, 1],
  exit: [0.4, 0, 1, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

// Entrada de seção: 24 px para cima + opacidade, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.step, ease: easing.standard, delay: i * 0.06 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.highlight, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.press, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.step, ease: easing.standard } },
};
