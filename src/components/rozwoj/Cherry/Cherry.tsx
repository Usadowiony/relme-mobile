import { useMemo } from 'react';
import { SvgXml } from 'react-native-svg';
import { CHERRY_FACE, CHERRY_POT, CHERRY_TOPS, CHERRY_VIEWBOX } from './cherryArt';

// ─────────────────────────────────────────────────────────────
// Wiśnia w 9 etapach (grafiki z docs/rozwoj/reference/assets).
// `tone`: color – normalnie; muted – szara (przyszły etap na pasku);
// silhouette – jednolita czerń (cień na ścianie sceny, przezroczystość
// nadaje rodzic). Miniatury bez buźki (`face={false}`).
// ─────────────────────────────────────────────────────────────

export type CherryTone = 'color' | 'muted' | 'silhouette';

type Props = {
  stage: number;
  /** Szerokość w pt (wysokość wynika z proporcji 200×260). */
  width: number;
  face?: boolean;
  tone?: CherryTone;
};

const COLOR_ATTR = /(fill|stroke)="([^"]+)"/g;

function toGrey(value: string): string {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value)?.[1];
  if (!hex) return value; // rgba(...) – półprzezroczyste błyski zostają
  const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  // Ciemne części → średni szary, jasne → prawie biały (spłaszczony kontrast).
  const v = Math.round(178 + luminance * 62);
  const h = v.toString(16).padStart(2, '0');
  return `#${h}${h}${h}`;
}

function recolor(xml: string, tone: CherryTone): string {
  if (tone === 'color') return xml;
  return xml.replace(COLOR_ATTR, (_, attr: string, value: string) => {
    if (value === 'none') return `${attr}="none"`;
    return `${attr}="${tone === 'silhouette' ? '#000' : toGrey(value)}"`;
  });
}

const cache = new Map<string, string>();

function cherryXml(stage: number, face: boolean, tone: CherryTone): string {
  const index = Math.min(CHERRY_TOPS.length, Math.max(1, Math.round(stage))) - 1;
  const key = `${index}:${face}:${tone}`;
  let xml = cache.get(key);
  if (!xml) {
    const { width, height } = CHERRY_VIEWBOX;
    const body = CHERRY_TOPS[index] + CHERRY_POT + (face ? CHERRY_FACE : '');
    xml = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${recolor(body, tone)}</svg>`;
    cache.set(key, xml);
  }
  return xml;
}

export function cherryHeight(width: number) {
  return (width * CHERRY_VIEWBOX.height) / CHERRY_VIEWBOX.width;
}

export function Cherry({ stage, width, face = true, tone = 'color' }: Props) {
  const xml = useMemo(() => cherryXml(stage, face, tone), [stage, face, tone]);
  return <SvgXml xml={xml} width={width} height={cherryHeight(width)} />;
}
