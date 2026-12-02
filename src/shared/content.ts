/*
 * Todo o texto do site (en-US). Componentes não têm string solta.
 * FICTÍCIO: preços (09: em aberto), reembolso, contato, pedido de demonstração, texto do aviso de segurança (09, item 1)
 * e textos legais. Revisar antes de publicar.
 */
import { PRICE_MANUAL, PRICE_SET, SET, usd } from './catalog';

export const BRAND = 'Book Barn Digital';
export const BRAND_SHORT = 'Book Barn';
export const DOMAIN = 'bookbarndigital.com';
export const CONTACT = 'help@bookbarndigital.com';
export const REFUND_DAYS = 14;
export const DEMO_EMAIL = 'sam@ridgefarm.net';

const SET$ = usd(PRICE_SET);
const ONE$ = usd(PRICE_MANUAL);

export const nav = {
  brand: BRAND_SHORT,
  home: `${BRAND}, home`,
  skip: 'Skip to content',
  manuals: 'Manuals',
  parts: 'Free parts list',
  set: `All six, ${SET$}`,
  menu: 'Menu',
  close: 'Close',
  mobile: [
    { href: '/manuals', label: 'Manuals', note: 'Six build manuals, PDF' },
    { href: '/parts-list', label: 'Free parts list', note: 'Open a sample, no email' },
    { href: '/access', label: 'My library', note: 'Sign in with your purchase email' },
  ],
};

export const buy = {
  set: `Get all six, ${SET$}`,
  setShort: 'Buy the set',
  one: (price = ONE$) => `Buy this manual, ${price}`,
  alone: `or this manual alone, ${ONE$}`,
  orSet: `or all six for ${SET$}`,
  choose: `Choose one manual, ${ONE$}`,
  opening: 'Opening checkout…',
};

export const sheet = {
  coord: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  rows: [1, 2, 3, 4, 5],
  number: (n: number, of = 6) => `Sheet ${String(n).padStart(2, '0')} / ${String(of).padStart(2, '0')}`,
  manual: (n: number, scale: string) => `Manual ${String(n).padStart(2, '0')} · Scale ${scale}`,
  scale: (scale: string) => `Scale ${scale}`,
  specs: (pages: number, plans: number, parts: number) => [
    `${pages} pages`,
    `${plans} plans`,
    `${parts} parts`,
    'ft + in',
  ],
  note: `PDF download. Nothing ships. ${REFUND_DAYS}-day refund.`,
  plate: (n: number) => `Manual ${String(n).padStart(2, '0')}`,
  plateMeta: (pages: number, plans: number, parts: number) => `${pages} pp · ${plans} plans · ${parts} parts`,
  plateShort: (pages: number, parts: number) => `${pages} pp · ${parts} parts`,
  assemblies: (n: number, parts: number) => `${n} assemblies, ${parts} parts`,
  drawingA11y: (title: string, n: number) => `Exploded view of ${title}: ${n} numbered assemblies, listed alongside.`,
};

export const home = {
  shelf: {
    eyebrow: `Sheet 02 · ${SET.name}`,
    title: ['Six builds,', 'one shelf.'],
    body: `Six PDF build manuals for a small holding: ${SET.pages} pages, ${SET.plans} plans and ${SET.parts} parts. Each one opens as an exploded view, with plans in feet and inches, a bill of materials and the order of assembly.`,
    meta: (pages: number, plans: number, parts: number) => `${pages} pp · ${plans} plans · ${parts} parts · ${ONE$}`,
  },
  sample: {
    eyebrow: 'Sample · Manual 01, Sheet 07',
    title: 'The parts list, free, before you pay.',
    body: 'Same numbers as the drawing. Point at a number and its row lights up; point at a row and the part lights up.',
    bodyTouch: 'Same numbers as the drawing. Tap a number and its row lights up.',
    rest: (from: number, to: number, total: number) =>
      `Rows ${String(from).padStart(2, '0')} to ${String(to).padStart(2, '0')} are in the full list. ${total} parts in all.`,
    cta: 'Open the full parts list',
  },
  notes: {
    eyebrow: 'General notes',
    title: 'For the person holding the tape measure.',
    yes: 'For you if you own a few acres, have a circular saw and a free weekend, and want the plan settled before the trip to the lumber yard.',
    no: 'Not for you if you want a kit delivered to the door or a stamped engineering set. These are owner-builder plans.',
    detail: 'Detail A · Strap hinge, scale 1:2',
    detailA11y: 'Detail drawing of a strap hinge, 3 1/2 inches wide.',
    dim: '3 1/2 in',
  },
  safety: {
    eyebrow: 'Before you build · Sheet 00',
    title: 'Read the safety sheet first.',
    // FICTÍCIO: texto final do aviso de segurança em aberto com o cliente (09, item 1).
    body: 'Every manual opens with a safety sheet. Use each tool the way its maker says, and wear eye, ear and hand protection. Check your local building codes, permits and setbacks before you cut. Keep chickens and other animals out of the work area until the last screw is in and the build has been checked. The plans show one way to build; how it turns out depends on your site, your materials and your skill.',
  },
  price: {
    eyebrow: `${SET.name} · Bill of the set`,
    title: 'All six manuals, one price.',
    tag: { label: 'All six manuals', price: SET$, sub: 'One payment, card only. PDF download, nothing ships.' },
    list: [
      '6 × PDF build manual, for print or phone',
      `${SET.pages} pages, ${SET.plans} plans, ${SET.parts} parts listed`,
      'A bill of materials for every build',
      'A safety sheet at the front of each manual',
      'Read on any device, print the sheets you need',
    ],
  },
  refund: {
    rev: 'Rev',
    revValue: 'R1',
    window: 'Window',
    windowValue: `${REFUND_DAYS} days`,
    label: 'Refund',
    body: `If a manual is not what you need, email ${CONTACT} within ${REFUND_DAYS} days of purchase and the full amount goes back to your card. No form.`,
  },
  faq: {
    eyebrow: 'Sheet 09 · Questions',
    title: 'Asked on the build site.',
  },
  photos: {
    tape: {
      alt: 'Close-up of two steel tape measures crossed, marked in feet and inches.',
      caption: 'Ref. 03 · Tape, ft + in',
    },
    gloves: {
      alt: 'Gloved hands marking a length of rough lumber with a carpenter pencil.',
      caption: 'Ref. 00 · Gloves on, mark before you cut',
    },
    beds: {
      alt: 'Rows of wooden raised beds with young cabbages and straw mulch in a fenced garden.',
      caption: 'Ref. 02 · Raised beds, first season',
    },
    coop: {
      alt: 'White hens inside a wood-framed coop with wire-mesh walls and a corrugated roof, on a sunny lawn.',
      caption: 'Ref. 01 · Coop and run, built on site',
    },
  },
};

export const faqs = [
  {
    q: 'Do the plans use feet and inches?',
    a: 'Yes. Every plan is drawn in feet and inches, and the bill of materials uses US lumber sizes.',
  },
  {
    q: 'What skill level do I need?',
    a: 'If you can measure, cut square and drive a screw straight, you can build any of the six. Each manual marks the two or three steps that need a second pair of hands.',
  },
  {
    q: 'Which tools does each build use?',
    a: 'A circular saw, a drill-driver, a tape, a square and a level cover most of it. The first page of each manual lists the tools for that build, and nothing on the list is specialist.',
  },
  {
    q: 'Do I need a permit?',
    a: 'It depends on where you live. Sheds, cisterns and fences often have local rules on size, height and setbacks. Check with your county or town before you cut; the manuals cannot know your local code.',
  },
  {
    q: 'Can I read them on my phone in the shed?',
    a: 'Yes. The PDFs are laid out to read on a phone, and every sheet prints on US Letter if you would rather pin it to the wall.',
  },
  {
    q: 'What if a manual is not right for me?',
    a: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase and the full amount goes back to your card. No form.`,
  },
];

export const manualsPage = {
  eyebrow: 'Index · Six manuals',
  title: 'Six build manuals.',
  body: `Each manual is one project, from the drawing to the last part. ${ONE$} each, or all six for ${SET$}.`,
  open: 'Open the manual',
  parts: 'Free parts list',
};

export const manualPage = {
  back: 'Manuals',
  safetyTitle: 'Safety sheet first',
  safety:
    'Use each tool the way its maker says, wear eye, ear and hand protection, check local codes and permits before you cut, and keep animals out of the work area.',
  partsTitle: 'Bill of materials',
  partsCta: 'Open the free parts list',
  others: 'The other five',
};

export const partsPage = {
  eyebrow: 'Free parts list · No email',
  title: 'See the parts list before you pay.',
  body: 'Pick a manual. The list opens right here, numbered like the drawing.',
  sheetEyebrow: (n: number) => `Sample · Manual ${String(n).padStart(2, '0')}`,
  sheetTitle: (title: string) => `${title}: the parts list.`,
  pdf: 'Download as PDF',
  head: { part: 'Part', item: 'Item', qty: 'Qty', size: 'Size', itemSize: 'Item / size' },
  rowA11y: (n: number, name: string) => `Highlight part ${String(n).padStart(2, '0')}, ${name}`,
  total: (parts: number) => `${parts} parts in all, including fixings.`,
};

export const setPage = {
  eyebrow: `${SET.name} · The set of six`,
  title: 'All six manuals, one price.',
  body: `Buying the six one by one costs ${usd(PRICE_MANUAL * 6)}. The set is ${SET$}, with the same files and the same ${REFUND_DAYS}-day refund.`,
};

export const stickyBar = { label: 'All six manuals', price: SET$, cta: 'Buy the set' };

export const checkout = {
  brand: BRAND.toUpperCase(),
  secure: 'Secure checkout by 2thx',
  total: 'Total due today',
  foot: `One-time payment in US dollars. Digital download, nothing ships. ${REFUND_DAYS}-day refund.`,
  setPlate: 'Manuals 01–06',
  setPlateTitle: 'All six build manuals',
  setPlateMeta: `${SET.pages} pp · ${SET.plans} plans · PDF`,
  title: 'Pay with card',
  body: 'You type your card on the secure page of 2thx, our payment provider. Your receipt and download link go to the email you use there.',
  pay: (total: string) => `Pay ${total}`,
  retry: (total: string) => `Try again, pay ${total}`,
  processing: 'Processing payment…',
  card: '2thx handles the card. Book Barn never sees the number.',
  declined: 'Your card was declined. Nothing was charged. Try another card.',
  network: 'We could not reach the payment network. Nothing was charged. Check your connection and try again.',
  back: 'Back',
  none: {
    title: 'Pick what to buy first.',
    body: 'Checkout needs a manual or the set.',
    cta: 'See the six manuals',
  },
};

export const thanks = {
  eyebrow: 'Sheet 10 · Receipt',
  titleSet: 'Your six manuals are on the shelf.',
  titleOne: (title: string) => `${title} is on the shelf.`,
  body: 'Receipt and a sign-in link went to the email you paid with. Start with sheet 00, the safety sheet, before you cut anything.',
  cta: 'Open my library',
  order: (ref: string, total: string) => `Order ${ref} · ${total}`,
  none: {
    title: 'No receipt on this sheet.',
    body: 'This page opens after a payment. If you already paid, sign in with your purchase email to download.',
    cta: 'Sign in to my library',
  },
};

export const access = {
  eyebrow: 'Sheet 11 · Your shelf',
  title: 'Sign in with your purchase email.',
  body: 'We send a one-time link. It works for 24 hours, on any device.',
  label: 'Email used at checkout',
  placeholder: 'you@example.com',
  hint: 'No password needed.',
  error: 'Enter a full email address, like sam@ridgefarm.net.',
  submit: 'Send my sign-in link',
  sending: 'Sending…',
  help: ['Link expired? Ask for a new one here. Wrong email? Write to ', CONTACT, '.'] as const,
  expired: 'That sign-in link has expired. Ask for a new one below; your manuals are still yours.',
  sent: {
    title: 'Check your email.',
    body: (email: string) => `If ${email} bought a manual here, a sign-in link is on its way. It works for 24 hours.`,
    demo: 'Open the demo library',
    other: 'Use another email',
  },
  drawingA11y: 'Exploded view of the root cellar.',
};

export const library = {
  eyebrow: 'Sheet 11 · Your shelf',
  title: 'Six manuals, ready to build from.',
  titleOne: 'Your manual, ready to build from.',
  meta: (email: string) => `${email} · link valid for 24 hours`,
  download: 'Download PDF',
  downloadA11y: (title: string) => `Download ${title}, PDF`,
  plateMeta: (pages: number, plans: number, mb: number) => `${pages} pp · ${plans} plans · ${mb.toFixed(1)} MB`,
  preparing: 'Preparing your file…',
  preparingNote: (n: number) =>
    `${n === 1 ? 'One file is' : `${['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][n]} files are`} still being prepared. They are usually ready in about a minute, and we email you when they are.`,
  zip: (mb: string) => `Download all six (ZIP, ${mb} MB)`,
  starting: 'Starting download…',
  done: 'Downloaded',
  failed: 'The file did not download. Your link still works; try again.',
  invite: `Want the other five? The set is ${SET$} in all.`,
  inviteCta: 'See the set',
  empty: {
    title: 'Nothing on this shelf yet.',
    body: 'This email has no purchase on file.',
    cta: 'See the six manuals',
  },
  signOut: 'Sign out',
};

/** document.title por rota (08: título próprio por manual). */
export const titles = {
  home: `${BRAND} · Six PDF build manuals for a small holding`,
  manuals: `Six build manuals · ${BRAND}`,
  manual: (title: string) => `${title}, PDF build manual · ${BRAND}`,
  parts: `Free parts lists · ${BRAND}`,
  partsOne: (title: string) => `${title} parts list · ${BRAND}`,
  set: `${SET.name}, all six manuals · ${BRAND}`,
  checkout: `Checkout · ${BRAND}`,
  thanks: `Receipt · ${BRAND}`,
  access: `My library · ${BRAND}`,
  legal: (title: string) => `${title} · ${BRAND}`,
  notFound: `Part not found · ${BRAND}`,
};

export const notFound = {
  eyebrow: 'Sheet 404',
  title: 'Part not found.',
  body: 'This sheet is not in the set. The six manuals are.',
  cta: 'See the six manuals',
  drawingA11y: 'Exploded view of a fence section.',
};

export const footer = {
  drawnBy: 'Drawn by',
  sheet: 'Sheet',
  sheetValue: ['1 of 1', 'Six build manuals, PDF'],
  pages: 'Pages',
  links: [
    { label: 'Refund policy', href: '/refund' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: CONTACT, href: `mailto:${CONTACT}` },
  ],
  safety: 'Build safely',
  safetyBody:
    'Wear eye and ear protection, check your local building codes and permits, and keep animals clear of the work area. The manuals guide the build; they do not guarantee a result.',
};

type LegalDoc = { title: string; updated: string; sections: { h: string; p: string }[] };
const UPDATED = 'Last updated November 11, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/refund': {
    title: 'Refund policy',
    updated: UPDATED,
    sections: [
      { h: 'Window', p: `${REFUND_DAYS} days from purchase, for a single manual or the set.` },
      {
        h: 'How',
        p: `Email ${CONTACT} from the address you paid with. No form. The full amount goes back to your card through 2thx.`,
      },
      { h: 'Timing', p: 'Banks usually show the refund within 5 to 10 business days.' },
    ],
  },
  '/privacy': {
    title: 'Privacy',
    updated: UPDATED,
    sections: [
      { h: 'What we keep', p: 'The email you pay with and what you bought, to send your receipt and download links.' },
      { h: 'Cards', p: 'Card details go to 2thx, our payment provider. We never see the number.' },
      { h: 'Analytics', p: 'Cookieless page counts only: which pages open, and when a sample or checkout starts.' },
      { h: 'Your choices', p: `Ask for a copy or deletion of your data at ${CONTACT}.` },
    ],
  },
  '/terms': {
    title: 'Terms',
    updated: UPDATED,
    sections: [
      {
        h: 'What you buy',
        p: `PDF build manuals: ${ONE$} each or ${SET$} for all six, one payment by card in US dollars. Nothing ships.`,
      },
      {
        h: 'Licence',
        p: 'Build from the plans as often as you like for your own property. Please do not resell or share the files.',
      },
      {
        h: 'Owner-builder plans',
        p: 'The manuals guide the build; they do not replace a licensed professional, an engineering stamp or your local building code, and they do not guarantee a result.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
};
