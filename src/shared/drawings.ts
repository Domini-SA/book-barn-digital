/*
 * Vistas explodidas: os seis SVGs exportados do Figma (07 → 8 Componentes assinatura → Exploded view), com
 * "Include id attribute" e texto sem contorno. Na carga, cada SVG é preparado para o site:
 *  - cores fixas viram tokens: tinta → currentColor; esmalte → .d-bg; branco → .d-white (máscaras ficam brancas);
 *  - ids ganham prefixo por instância (o mesmo desenho aparece várias vezes na página e usa <mask>);
 *  - cada "Part callout" vira .callout com data-part = número do balão (ligado à lista de peças);
 *  - traços ganham pathLength="1" para se desenharem uma vez (styles.css).
 */
const raw = import.meta.glob('../assets/drawings/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

export const DRAWINGS: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, svg]) => [path.replace(/^.*\/(.+)\.svg$/, '$1'), svg]),
);

const SHAPES = '(?:path|rect|circle|ellipse|polygon|polyline)';
const safe = (id: string) => id.replace(/&#\d+;/g, '').replace(/[^A-Za-z0-9_-]+/g, '-');

export function prepareSvg(svg: string, prefix: string): string {
  let s = svg
    // tamanho fluido: fica o viewBox
    .replace(/<svg([^>]*?)\swidth="[\d.]+"\s+height="[\d.]+"/, '<svg$1')
    .replace(/(fill|stroke)="#14160A"/gi, '$1="currentColor"')
    .replace(new RegExp(`(<${SHAPES}\\b[^>]*?)\\sfill="#859F04"`, 'gi'), '$1 class="d-bg"')
    .replace(new RegExp(`(<${SHAPES}\\b[^>]*?)\\sfill="white"`, 'gi'), '$1 class="d-white"');
  // ids únicos por instância (e as referências url(#…) que apontam para eles)
  s = s
    .replace(/\sid="([^"]+)"/g, (_, id: string) => ` id="${prefix}-${safe(id)}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id: string) => `url(#${prefix}-${safe(id)})`);
  // balões de peça
  s = s.replace(/<g id="([^"]*-Part-callout[^"]*)"/g, '<g class="callout" id="$1"');
  // traços desenháveis
  s = s.replace(/<path(?=[^>]*\sstroke=)/g, '<path pathLength="1"');
  return s;
}

/** Números dos balões de um desenho, na ordem em que aparecem. */
export function calloutNumbers(svg: string): number[] {
  return [...svg.matchAll(/<tspan[^>]*>(\d{2})<\/tspan>/g)].map((m) => Number(m[1]));
}
