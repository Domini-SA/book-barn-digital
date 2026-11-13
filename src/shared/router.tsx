import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type Ref } from 'react';

/*
 * Roteador mínimo (History API). As rotas dinâmicas (/departments/:slug, /title/:slug) são resolvidas em
 * pageFor() no App; não vale trazer uma biblioteca de rotas para isso.
 */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('popstate', cb);
  };
}

const current = () => window.location.pathname + window.location.search;

export function navigate(to: string, { replace = false } = {}) {
  if (to === current()) return;
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to);
  if (!to.includes('#')) window.scrollTo({ top: 0 });
  listeners.forEach((l) => l());
}

export function useLocation() {
  const href = useSyncExternalStore(subscribe, current);
  const url = new URL(href, window.location.origin);
  return { path: url.pathname.replace(/\/+$/, '') || '/', search: url.searchParams, href };
}

export const usePathname = () => useLocation().path;

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; ref?: Ref<HTMLAnchorElement> };

/** Link interno: navega sem recarregar; âncoras (#) e links externos seguem o navegador. */
export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Arquivos (download) e nova aba ficam com o navegador.
    if (!href.startsWith('/') || href.startsWith('/#') || rest.download !== undefined || rest.target) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
