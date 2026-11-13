import { BRAND, DOMAIN, footer } from '@/shared/content';
import { cn, container } from '@/shared/design-system';
import { Link } from '@/shared/router';

// Rodapé (07): carimbo de folha em tinta — autor, folha, páginas legais e o aviso de segurança curto.
export function Footer() {
  const cell = 'border-line-on-ink p-5 md:p-6';
  const label = 'font-code text-mono font-medium text-accent-on-ink uppercase';
  const item = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline';
  return (
    <footer className="on-ink bg-bg-ink text-on-ink">
      <div className={cn(container, 'py-12 md:py-16')}>
        <div className="grid border-2 border-line-on-ink md:grid-cols-2 lg:grid-cols-4">
          <div className={cn(cell, 'border-b-2 md:border-r-2 lg:border-b-0')}>
            <p className={label}>{footer.drawnBy}</p>
            <p className="mt-3">{BRAND}</p>
            <p className="mt-2">{DOMAIN}</p>
          </div>
          <div className={cn(cell, 'border-b-2 lg:border-r-2 lg:border-b-0')}>
            <p className={label}>{footer.sheet}</p>
            {footer.sheetValue.map((v) => (
              <p key={v} className="mt-2 first-of-type:mt-3">
                {v}
              </p>
            ))}
          </div>
          <nav aria-label={footer.pages} className={cn(cell, 'border-b-2 md:border-r-2 md:border-b-0')}>
            <p className={label}>{footer.pages}</p>
            <ul className="mt-1">
              {footer.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith('mailto:') ? (
                    <a href={l.href} className={item}>
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className={item}>
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className={cell}>
            <p className={label}>{footer.safety}</p>
            <p className="mt-3">{footer.safetyBody}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
