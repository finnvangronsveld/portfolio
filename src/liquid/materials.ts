// De stoffen waar het wezen uit kan bestaan. Kleuren komen uit de CSS-tokens, zodat er één bron is.
export type MaterialName = 'water' | 'ink' | 'mercury';
export type RGB = [number, number, number];

export interface Material {
  tint: number;      // hoe sterk de stof zijn omgeving kleurt
  opaque: number;    // 0 = doorzichtig, 1 = dekkend
  refract: number;   // lensvervorming over foto's, in px
  metal: number;     // 0 = mat, 1 = spiegelend
  body: RGB;
}

export const ORDER: MaterialName[] = ['water', 'ink', 'mercury'];

let probe: CanvasRenderingContext2D | null = null;

/** Zet eender welke CSS-kleur (ook oklch) om naar lineair-onbewerkte sRGB 0..1. */
export function cssColor(value: string): RGB {
  probe ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return [d[0] / 255, d[1] / 255, d[2] / 255];
}

export function token(name: string): RGB {
  return cssColor(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
}

export interface Palette {
  materials: Record<MaterialName, Material>;
  flood: RGB;
  ink: RGB;
}

export function loadPalette(): Palette {
  return {
    materials: {
      water: { tint: 0.07, opaque: 0, refract: 30, metal: 0, body: token('--color-water') },
      ink: { tint: 0, opaque: 0.97, refract: 0, metal: 0, body: token('--color-ink') },
      mercury: { tint: 0, opaque: 1, refract: 0, metal: 1, body: token('--color-mercury') },
    },
    flood: token('--color-accent'),
    ink: token('--color-ink'),
  };
}
