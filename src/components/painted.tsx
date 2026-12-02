/*
 * Painted sprites (AI-generated, cut out and compressed to WebP in
 * public/art/sprites). They give garlands, lamps and bells the same
 * hand-painted finish as the courtyard plates while staying ordinary SVG
 * nodes, so the existing motion classes still move them.
 */
export type Sprite =
  | "marigold-orange"
  | "marigold-yellow"
  | "rose"
  | "jasmine"
  | "leaf"
  | "diya"
  | "bell"
  | "bougainvillea";

/** Natural width / height of each sprite file. */
const aspect: Record<Sprite, number> = {
  "marigold-orange": 96 / 92,
  "marigold-yellow": 96 / 93,
  rose: 96 / 85,
  jasmine: 96 / 94,
  leaf: 94 / 128,
  diya: 124 / 160,
  bell: 55 / 128,
  bougainvillea: 160 / 155,
};

export function spritePath(sprite: Sprite) {
  return `/art/sprites/${sprite}.webp`;
}

/** Picks the painted flower that best matches a legacy flat colour. */
export function flowerFor(color: string): Sprite {
  const hex = color.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(
    (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
  );
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  if (light > 0.8) return "jasmine";
  let hue = 0;
  if (max !== min) {
    const d = max - min;
    hue =
      max === r
        ? ((g - b) / d) % 6
        : max === g
          ? (b - r) / d + 2
          : (r - g) / d + 4;
    hue = (hue * 60 + 360) % 360;
  }
  if (hue > 300 || hue < 14) return "rose";
  if (hue < 37) return "marigold-orange";
  return "marigold-yellow";
}

/** A sprite centred on (x, y), `size` units tall. */
export function Painted({
  sprite,
  x,
  y,
  size,
  rotate = 0,
  className,
}: {
  sprite: Sprite;
  x: number;
  y: number;
  size: number;
  rotate?: number;
  className?: string;
}) {
  const width = size * aspect[sprite];
  return (
    <image
      className={className}
      href={spritePath(sprite)}
      x={-width / 2}
      y={-size / 2}
      width={width}
      height={size}
      transform={`translate(${x} ${y})${rotate ? ` rotate(${rotate})` : ""}`}
    />
  );
}
