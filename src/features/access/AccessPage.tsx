import { motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { getManual, manuals, SET, type Manual } from '@/shared/catalog';
import { access, DEMO_EMAIL, library, sheet } from '@/shared/content';
import { Button, ButtonLink, cn, container, CoverPlate, Drawing, Eyebrow, Field } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, isEmail, ownedManuals, readSession, writeSession } from './session';

/**
 * /access (04/06): biblioteca e pedido de link novo, sem conta nem senha. Estados de demonstração por URL:
 * ?token=demo (link válido → os seis na estante) · ?token=expired (link vencido) · ?files=preparing ou
 * ?order=pending (três arquivos em preparo) · ?download=fail (falha no download) · ?library=empty (sem compra).
 */
export function AccessPage() {
  const { search } = useLocation();
  const token = search.get('token');
  const [, refresh] = useState(0);

  // Link válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    if (!readSession()) writeSession(DEMO_EMAIL, [SET.slug]);
    navigate('/access', { replace: true });
  }, [token]);

  const session = token === 'expired' ? null : readSession();
  if (session) {
    const empty = search.get('library') === 'empty';
    return (
      <Library
        email={session.email}
        owned={empty ? [] : ownedManuals(session.products)}
        preparingAtStart={search.get('files') === 'preparing' || search.get('order') === 'pending'}
        fail={search.get('download') === 'fail'}
        onSignOut={() => {
          clearSession();
          refresh((n) => n + 1);
        }}
      />
    );
  }
  return <RequestLink expired={token === 'expired'} />;
}

function RequestLink({ expired }: { expired: boolean }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const cellar = getManual('root-cellar')!;

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!isEmail(email)) {
      setError(access.error);
      input.current?.focus();
      return;
    }
    setSending(true);
    // Resposta igual com ou sem compra: não revela quais e-mails compraram.
    window.setTimeout(() => {
      setSending(false);
      setSentTo(email.trim());
    }, 900);
  }

  const [h0, c, h2] = access.help;
  return (
    <main
      id="content"
      className={cn(
        container,
        'grid min-h-[calc(100svh-4.5rem)] items-start gap-12 pt-10 pb-20 md:pt-20 lg:grid-cols-2',
      )}
    >
      <motion.div variants={cascade} initial="hidden" animate="shown" className="max-w-[36rem]" key={sentTo ?? 'form'}>
        <motion.div variants={cascadeItem}>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </motion.div>
        {expired && !sentTo && (
          <motion.p
            variants={cascadeItem}
            role="status"
            className="mt-6 border-[3px] border-error bg-surface px-4 py-3 font-semibold text-error"
          >
            {access.expired}
          </motion.p>
        )}
        {sentTo ? (
          <>
            <motion.h1 variants={cascadeItem} className="mt-4 code text-h1">
              {access.sent.title}
            </motion.h1>
            <motion.p variants={cascadeItem} role="status" className="mt-6 text-body-l">
              {access.sent.body(sentTo)}
            </motion.p>
            <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
              <Button variant="outline" onClick={() => setSentTo(null)}>
                {access.sent.other}
              </Button>
            </motion.div>
          </>
        ) : (
          <>
            <motion.h1 variants={cascadeItem} className="mt-4 code text-h1">
              {access.title}
            </motion.h1>
            <motion.p variants={cascadeItem} className="mt-5 text-body-l">
              {access.body}
            </motion.p>
            <motion.form variants={cascadeItem} noValidate onSubmit={submit} className="mt-8">
              <Field
                inputRef={input}
                label={access.label}
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder={access.placeholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                readOnly={sending}
                hint={access.hint}
                error={error}
              />
              <Button type="submit" loading={sending} className="mt-6 w-full">
                {sending ? access.sending : access.submit}
              </Button>
              <p className="mt-6 text-body">
                {h0}
                <a href={`mailto:${c}`} className="underline underline-offset-4">
                  {c}
                </a>
                {h2}
              </p>
            </motion.form>
          </>
        )}
      </motion.div>
      <Drawing
        name={cellar.drawing}
        label={access.drawingA11y}
        draw
        className="mx-auto hidden w-full max-w-[30rem] lg:block"
      />
    </main>
  );
}

type Status = 'idle' | 'starting' | 'done' | 'failed';

/** Download simulado: na versão real cada botão baixa por link assinado de validade curta (08). */
function Download({
  label,
  a11y,
  variant,
  preparing,
  fail,
  className,
}: {
  label: string;
  a11y?: string;
  variant: 'primary' | 'outline';
  preparing: boolean;
  fail: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const run = () => {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'done'), 1000);
  };
  const text = preparing
    ? library.preparing
    : { idle: label, starting: library.starting, done: library.done, failed: label }[status];
  return (
    <div className={className}>
      <Button
        variant={variant}
        loading={preparing || status === 'starting'}
        disabled={preparing}
        aria-label={preparing || status !== 'idle' ? undefined : a11y}
        onClick={run}
        className="w-full px-4"
      >
        {text}
      </Button>
      <span className="sr-only" aria-live="polite">
        {status === 'done' ? `${library.done}: ${a11y ?? label}` : ''}
      </span>
      {status === 'failed' && (
        <p role="alert" className="mt-2 text-body font-semibold text-error">
          {library.failed}
        </p>
      )}
    </div>
  );
}

function Library({
  email,
  owned,
  preparingAtStart,
  fail,
  onSignOut,
}: {
  email: string;
  owned: Manual[];
  preparingAtStart: boolean;
  fail: boolean;
  onSignOut: () => void;
}) {
  const [preparing, setPreparing] = useState(preparingAtStart);
  // Arquivos em preparo: a página atualiza sozinha (demonstração: 6 s). Os três últimos da estante (06).
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);
  const waiting = new Set(preparing ? owned.slice(-3).map((m) => m.slug) : []);
  const all = owned.length === manuals.length;
  const zipMb = owned.reduce((s, m) => s + m.sizeMb, 0).toFixed(1);

  return (
    <main id="content" className={cn(container, 'min-h-[calc(100svh-4.5rem)] pt-10 pb-20 md:pt-16')}>
      <motion.div variants={cascade} initial="hidden" animate="shown">
        <motion.div variants={cascadeItem}>
          <Eyebrow>{library.eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1 variants={cascadeItem} className="mt-4 code text-h1">
          {owned.length === 1 ? library.titleOne : library.title}
        </motion.h1>
        <motion.p variants={cascadeItem} className="mt-3 font-code text-mono">
          {library.meta(email)}
        </motion.p>

        {owned.length === 0 ? (
          <motion.div variants={cascadeItem} className="mt-10 max-w-[34rem] border-2 border-line bg-surface p-6">
            <h2 className="code text-h3">{library.empty.title}</h2>
            <p className="mt-3 text-body">{library.empty.body}</p>
            <ButtonLink href="/manuals" className="mt-6">
              {library.empty.cta}
            </ButtonLink>
          </motion.div>
        ) : (
          <>
            {waiting.size > 0 && (
              <motion.p
                variants={cascadeItem}
                role="status"
                className="mt-8 max-w-[58rem] border-2 border-line bg-surface px-4 py-3 text-body"
              >
                {library.preparingNote(waiting.size)}
              </motion.p>
            )}
            <motion.ul
              variants={cascadeItem}
              className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5"
            >
              {owned.map((m) => (
                <li key={m.slug} className="max-sm:max-w-[16rem]">
                  <CoverPlate
                    label={sheet.plate(m.n)}
                    title={m.title}
                    meta={library.plateMeta(m.pages, m.plans, m.sizeMb)}
                  />
                  <Download
                    label={library.download}
                    a11y={library.downloadA11y(m.title)}
                    variant="outline"
                    preparing={waiting.has(m.slug)}
                    fail={fail}
                    className="mt-3"
                  />
                </li>
              ))}
            </motion.ul>
            {all ? (
              <motion.div variants={cascadeItem} className="mt-10">
                <Download
                  label={library.zip(zipMb)}
                  variant="primary"
                  preparing={false}
                  fail={fail}
                  className="w-fit max-w-full"
                />
              </motion.div>
            ) : (
              <motion.div variants={cascadeItem} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <p className="text-body-l">{library.invite}</p>
                <ButtonLink href={`/${SET.slug}`} variant="outline">
                  {library.inviteCta}
                </ButtonLink>
              </motion.div>
            )}
          </>
        )}
        <motion.div variants={cascadeItem} className="mt-12">
          <Button variant="outline" onClick={onSignOut}>
            {library.signOut}
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
}
