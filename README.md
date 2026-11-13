# Book Barn Digital — site (The Barn Shelf)

Loja de seis manuais de obra em PDF para um sítio pequeno (galinheiro, canteiros, cisterna, cerca, galpão e adega),
**US$19 cada** ou **US$79 os seis** (conjunto The Barn Shelf), pagamento único no cartão, reembolso de 14 dias.
Direção visual **A — Vista Explodida** (07, 2026-11-09): esmalte-alfafa, tinta e branco, vistas explodidas com balões
numerados ligados à lista de peças. Mesmo molde e stack do `motor-page`, `book-byte-bay` e `book-brook-digital`.

Os PNGs do Figma (`figma/`) não vão para o repositório. Copy do site em **en-US**, preço em USD, só cartão.
Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5226
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5227)
npm run lint && npm run typecheck && npm test
python scripts/make-samples.py   # regera public/samples/<manual>-parts-list.pdf a partir do catálogo
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Google Sans Code** 800 nos títulos e 500 em cotas e numeração; **Radio Canada** 400/600 no corpo e na
interface).

## Telas

| Rota                              | Tela do Figma (06 / 04)                       | Estados                                                                                                                                                                                                                                                                                                                |
| --------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                               | Home desktop 1440 / mobile 390 / rolando      | folha 01 (galinheiro explodido + placa 00 + carimbo com "Get all six") · as seis obras · amostra da lista (balão ↔ linha) · notas gerais · aviso de segurança entre fitas · preço · reembolso · FAQ. Mobile: barra fixa do conjunto                                                                                    |
| `/manuals`                        | (sitemap 04)                                  | os seis, cada um com desenho, placa, preço e a lista grátis                                                                                                                                                                                                                                                            |
| `/manuals/:slug`                  | (sitemap 04)                                  | a folha do manual ("Buy this manual, US$19" / "or all six"), aviso de segurança, lista de materiais, os outros cinco                                                                                                                                                                                                   |
| `/parts-list` `/parts-list/:slug` | (sitemap 04)                                  | amostra grátis sem e-mail: lista completa ligada ao desenho + PDF                                                                                                                                                                                                                                                      |
| `/barn-shelf`                     | (sitemap 04)                                  | o conjunto dos seis                                                                                                                                                                                                                                                                                                    |
| `/checkout?product=…`             | Checkout 2thx — 7 estados                     | `product=barn-shelf` ou o slug de um manual · pronto · processando · recusado (`?payment=declined`) · erro de rede · sucesso = `/thanks` · sem produto → "Pick what to buy first."                                                                                                                                     |
| `/thanks`                         | (sucesso do checkout)                         | `?ref=` do pedido salvo → recibo (conjunto ou manual) · sem `ref` → "No receipt on this sheet."                                                                                                                                                                                                                        |
| `/access`                         | access + Biblioteca desktop/mobile/preparando | pedir link (erro em texto) · link enviado (resposta neutra) · link vencido (`?token=expired`) · biblioteca (`?token=demo`) · três arquivos em preparo (`?files=preparing` ou `?order=pending`) · falha no download (`?download=fail`) · sem compra (`?library=empty`) · dono de um manual vê o convite para o conjunto |
| `/refund` `/privacy` `/terms`     | (sitemap 04)                                  |                                                                                                                                                                                                                                                                                                                        |
| qualquer outra                    | 404                                           | "Part not found." com a cerca explodida, `noindex`                                                                                                                                                                                                                                                                     |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?files=preparing`,
`/access?download=fail`, `/access?library=empty`, `/thanks?ref=BB-DEMO`, `/checkout?product=barn-shelf&payment=declined`.

## Onde mexer

- **Catálogo e preços:** `src/content/catalog.json` (manuais, conjuntos de peças, páginas, plantas, escalas, tamanhos,
  `pricePerManual`, `setPrice`). É lido pelo site (`src/shared/catalog.ts`), pelo servidor (`server/prices.mjs`) e por
  `scripts/make-samples.py`. Mudar preço = mudar só o JSON; o teste `api.test.ts` confere site × servidor.
- Texto: `src/shared/content.ts` (inclui `titles`, o `document.title` de cada rota).
- Desenhos: `src/assets/drawings/*.svg` (export do 07 com ids); `src/shared/drawings.ts` troca as cores por tokens,
  prefixa ids e marca os balões. O teste `drawings.test.ts` confere que os balões batem com a lista de cada manual.
- Tokens: `src/styles.css` (`@theme` do 07).
- Componentes da direção: `src/shared/design-system/components/Sheet.tsx` (placa, moldura com coordenadas, lista de
  conjuntos, tabela de peças, etiqueta de preço) e `Drawing.tsx`.

## Motion

- Tokens do 07: press 100, highlight 150, passo 400, traço 900 ms; easing standard `(0.2,0,0,1)`, traço
  `(0.65,0,0.35,1)`, exit `(0.4,0,1,1)`.
- **Assinatura:** os traços da vista explodida se desenham uma vez (`stroke-dashoffset`, 900 ms) e o branco e os
  balões entram depois. Balão e linha da lista acendem juntos em 150 ms (hover, foco ou toque, nos dois sentidos).
- Seções entram subindo 24 px; a barra fixa do mobile sobe em 150 ms.
- Com "reduzir movimento": desenho completo desde o início; o destaque de peça continua.

## Conteúdo fictício

Marcados `FICTÍCIO` em `content.ts` e `catalog.ts` (o 09 deixa em aberto):

- preços US$19 / US$79, reembolso de 14 dias, e-mail de contato, e-mail da demonstração;
- nomes dos conjuntos além do galinheiro, listas de materiais, escalas e tamanhos dos arquivos;
- texto final do aviso de segurança (09, item 1) e textos legais;
- `public/samples/*-parts-list.pdf`: folhas-modelo geradas do catálogo, trocar pelas folhas reais dos manuais.

Autor fora do site. Revisão técnica das obras e revisão jurídica do aviso pendentes (08: fora do escopo do site).

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi

1. `/checkout?product=…`: **Pay US$79.00** (ou US$19.00) → `POST /api/checkout` com `{ product, ref }` (ref `BB-…`).
2. `server/checkout.mjs` pega o valor em `server/prices.mjs` (lido do `catalog.json`; o preço vindo do browser é
   ignorado) e chama `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` com `{ token, secret, amount,
method_pay: 'card', postback, return_url }`; devolve o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`; `/api/webhook` hoje só registra o recebimento (liberar o acesso e
   mandar o e-mail com o link assinado entra ali).
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede e nada é cobrado.

Testado contra uma API Dominipay falsa local: conjunto → `amount: 79`, manual → `amount: 19` mesmo com `amount`/`price`
adulterados no body, produto inválido (inclusive `__proto__`) → 400, sem credenciais → 503, `return_url` =
`/thanks?ref=BB-…`; no navegador, o Pay redireciona para o `checkout_url`, a volta mostra o recibo e, sem servidor,
aparece o erro de rede. A cobrança real depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/book-barn-digital.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787.

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages/R2. Aqui seguimos o molde dos outros sites: React + Framer Motion, nginx +
  endpoint Node. Downloads da biblioteca simulados (na versão real, link assinado do R2).
- **Montagem ligada à rolagem** (Doc — Motion: peças correndo pelos eixos por 1,2 tela; 5 passos no celular): os SVGs
  exportados não separam as peças em grupos (só os balões são grupos), então não há como mover peça por peça. Fica
  o traço que se desenha uma vez. Para ter a montagem, reexportar cada vista com um grupo por conjunto.
- O checkout do 06 desenha o formulário de cartão da 2thx; os campos ficam na página hospedada, e aqui ficam o resumo,
  o botão e os estados processando / recusado / erro de rede. O "Payment received" com contagem de 3 s é da 2thx;
  a volta cai no `/thanks`.
- O botão "Preparing your file…" fica no estilo desativado do 07 (cinza), não no contorno do 06.
- No mobile o desenho do herói é menor que no 06 para o CTA caber no primeiro viewport (390 × 844).
- O status HTTP 404 fica no nginx; o SPA só marca `noindex`.
