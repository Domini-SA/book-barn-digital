import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, type ReactNode } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { ManualPage, ManualsPage, PartsIndexPage, PartsPage, SetPage } from '@/features/manual/Pages';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { getManual, SET } from '@/shared/catalog';
import { legal, nav, titles } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const SET_PATH = `/${SET.slug}`;

/** Rota → página e título. `null` = 404 (noindex). */
function route(path: string, href: string): { page: ReactNode; title: string } | null {
  if (path === '/') return { page: <HomePage />, title: titles.home };
  if (path === '/manuals') return { page: <ManualsPage />, title: titles.manuals };
  if (path === '/parts-list') return { page: <PartsIndexPage />, title: titles.parts };
  if (path === SET_PATH) return { page: <SetPage />, title: titles.set };
  if (path === '/checkout') return { page: <CheckoutPage />, title: titles.checkout };
  if (path === '/thanks') return { page: <ThanksPage />, title: titles.thanks };
  if (path === '/access') return { page: <AccessPage key={href} />, title: titles.access };
  const doc = legal[path];
  if (doc) return { page: <LegalPage path={path} />, title: titles.legal(doc.title) };

  const [, base, slug, extra] = path.split('/');
  const m = slug && !extra ? getManual(slug) : undefined;
  if (m && base === 'manuals')
    return { page: <ManualPage key={m.slug} slug={m.slug} />, title: titles.manual(m.title) };
  if (m && base === 'parts-list')
    return { page: <PartsPage key={m.slug} slug={m.slug} />, title: titles.partsOne(m.title) };
  return null;
}

export function App() {
  const { path, href } = useLocation();
  // Checkout é tela de foco (06): sem nav nem rodapé; a marca e "Back" ficam no resumo.
  const focus = path === '/checkout';
  const r = route(path, href);
  const title = r?.title;

  useEffect(() => {
    document.title = title ?? titles.notFound;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora vinda de outra página (/#faq): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path, title]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {r?.page ?? <NotFoundPage />}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
