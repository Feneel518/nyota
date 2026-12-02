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
  | "bougainvillea"
  | "palm"
  | "fern"
  | "flower-pot"
  | "peacock"
  | "samai"
  | "lantern"
  | "banana"
  | "kalash";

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
  palm: 209 / 300,
  fern: 300 / 276,
  "flower-pot": 282 / 300,
  peacock: 125 / 300,
  samai: 135 / 300,
  lantern: 144 / 300,
  banana: 276 / 300,
  kalash: 263 / 300,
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

type Point = [number, number];

/** Points spread evenly by length along a quadratic curve from a through control c to b. */
function along(a: Point, c: Point, b: Point, count: number): Point[] {
  const at = (t: number): Point => [
    (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t ** 2 * b[0],
    (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t ** 2 * b[1],
  ];
  const samples = Array.from({ length: 121 }, (_, i) => at(i / 120));
  const lengths = [0];
  for (let i = 1; i < samples.length; i++)
    lengths.push(
      lengths[i - 1] +
        Math.hypot(
          samples[i][0] - samples[i - 1][0],
          samples[i][1] - samples[i - 1][1],
        ),
    );
  const total = lengths[lengths.length - 1];
  return Array.from({ length: count }, (_, k) => {
    const target = (total * k) / Math.max(count - 1, 1);
    const i = lengths.findIndex((l) => l >= target);
    return samples[Math.max(i, 0)];
  });
}

const round = (n: number) => Math.round(n * 10) / 10;

export type GarlandPalette = "marigold" | "jasmine";

/**
 * A threaded garland: blooms packed tightly enough to overlap, as real
 * marigold strings are, with leaves tucked between them, a soft shadow
 * beneath, and a rose-and-bell drop at the lowest point.
 */
export function Garland({
  from,
  to,
  sag,
  count,
  size = 11,
  palette = "marigold",
  drop = true,
}: {
  from: Point;
  to: Point;
  sag: number;
  count: number;
  size?: number;
  palette?: GarlandPalette;
  drop?: boolean;
}) {
  const control: Point = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + sag];
  const points = along(from, control, to, count);
  const lowest = points.reduce((best, p) => (p[1] > best[1] ? p : best));
  const bloom = (i: number): Sprite =>
    palette === "jasmine"
      ? i % 4 === 2
        ? "rose"
        : "jasmine"
      : i % 7 === 3
        ? "rose"
        : i % 2
          ? "marigold-yellow"
          : "marigold-orange";
  return (
    <g>
      <path
        d={`M${from[0]} ${from[1] + 3}Q${control[0]} ${control[1] + 3} ${to[0]} ${to[1] + 3}`}
        stroke="#3b1d27"
        strokeOpacity=".16"
        strokeWidth={size * 0.9}
        strokeLinecap="round"
        fill="none"
        style={{ filter: "blur(2px)" }}
      />
      <path
        d={`M${from[0]} ${from[1]}Q${control[0]} ${control[1]} ${to[0]} ${to[1]}`}
        stroke="#4f6a3e"
        strokeWidth="1.2"
        fill="none"
      />
      {points.map(([px, py], i) =>
        i % 3 === 1 ? (
          <Painted
            key={`leaf${i}`}
            sprite="leaf"
            x={round(px + (i % 2 ? 3 : -3))}
            y={round(py + size * 0.45)}
            size={size * 0.95}
            rotate={i % 2 ? 150 : 210}
          />
        ) : null,
      )}
      {points.map(([px, py], i) => (
        <Painted
          key={i}
          sprite={bloom(i)}
          x={round(px)}
          y={round(py)}
          size={round(
            size *
              (bloom(i) === "jasmine" ? 1.05 : 0.95 + ((i * 37) % 10) / 100),
          )}
          rotate={bloom(i) === "jasmine" ? (i % 2 ? 20 : -20) : (i * 67) % 360}
        />
      ))}
      {drop && (
        <g>
          <path
            d={`M${round(lowest[0])} ${round(lowest[1] + size * 0.4)}v${round(size * 0.8)}`}
            stroke="#c99a4a"
            strokeWidth=".8"
          />
          <Painted
            sprite="rose"
            x={round(lowest[0])}
            y={round(lowest[1] + size * 0.6)}
            size={round(size * 1.05)}
          />
          <Painted
            sprite="bell"
            x={round(lowest[0])}
            y={round(lowest[1] + size * 1.7)}
            size={round(size * 1.3)}
          />
        </g>
      )}
    </g>
  );
}

/**
 * A wedding varmala: a deep U of roses and jasmine, two blooms thick, with a
 * pendant cluster at the bottom. Centred on cx, hanging from y=top.
 */
export function Varmala({
  cx,
  top,
  depth,
  halfWidth,
  size = 8.4,
}: {
  cx: number;
  top: number;
  depth: number;
  halfWidth: number;
  size?: number;
}) {
  const count = Math.round((Math.PI * (halfWidth + depth)) / (size * 0.62));
  const ring = (inset: number) =>
    Array.from({ length: count }, (_, i) => {
      const t = (i / (count - 1)) * Math.PI;
      return [
        round(cx - Math.cos(t) * (halfWidth - inset)),
        round(top + Math.sin(t) * (depth - inset)),
      ] as Point;
    });
  const outer = ring(0);
  const inner = ring(size * 0.55);
  return (
    <g>
      <path
        d={`M${cx - halfWidth} ${top + 3}Q${cx - halfWidth} ${top + depth * 1.3 + 3} ${cx} ${top + depth + 3}Q${cx + halfWidth} ${top + depth * 1.3 + 3} ${cx + halfWidth} ${top + 3}`}
        stroke="#3b1d27"
        strokeOpacity=".14"
        strokeWidth={size}
        fill="none"
        style={{ filter: "blur(1.6px)" }}
      />
      {inner.map(([px, py], i) => (
        <Painted
          key={`in${i}`}
          sprite={i % 3 === 1 ? "marigold-yellow" : "jasmine"}
          x={px}
          y={py}
          size={round(size * 0.9)}
          rotate={i % 2 ? 25 : -25}
        />
      ))}
      {outer.map(([px, py], i) => (
        <Painted
          key={`out${i}`}
          sprite={i % 2 ? "jasmine" : "rose"}
          x={px}
          y={py}
          size={round(size * (i % 2 ? 1 : 1.05))}
          rotate={(i * 53) % 360}
        />
      ))}
      {/* Pendant: a rose bloom with two short jasmine strands */}
      {[-1, 1].map((side) => (
        <g key={side}>
          {[1, 2].map((k) => (
            <Painted
              key={k}
              sprite="jasmine"
              x={round(cx + side * 2.6)}
              y={round(top + depth + size * (0.6 + k * 0.75))}
              size={round(size * 0.8)}
              rotate={side * 12}
            />
          ))}
        </g>
      ))}
      <Painted
        sprite="rose"
        x={cx}
        y={round(top + depth + size * 0.55)}
        size={round(size * 1.3)}
      />
    </g>
  );
}

/** A prop standing on the floor: (x, ground) is the centre of its base. */
function Standing({
  sprite,
  x,
  ground,
  height,
  className,
}: {
  sprite: Sprite;
  x: number;
  ground: number;
  height: number;
  className?: string;
}) {
  return (
    <g className={className}>
      <ellipse
        cx={x}
        cy={ground - 1}
        rx={height * aspect[sprite] * 0.42}
        ry={height * 0.035 + 1}
        fill="#3a1f27"
        opacity=".22"
      />
      <Painted sprite={sprite} x={x} y={ground - height / 2} size={height} />
    </g>
  );
}

/**
 * Set dressing in front of the painted courtyard: palms and a peacock on the
 * left, a banana plant and flowers on the right, brass lamps and lanterns,
 * and a row of diyas along the front edge. Kept to the sides so the couple
 * and the mandap own the centre.
 */
export function SetDressing() {
  return (
    <g data-set-dressing="">
      {/* Left side: seen on wide and portrait crops; the copy panel covers it on desktop. */}
      <Standing sprite="fern" x={44} ground={458} height={74} />
      <g className="courtyard-foliage" style={{ animationDelay: "-3s" }}>
        <Standing sprite="banana" x={96} ground={414} height={124} />
      </g>
      <Standing sprite="lantern" x={196} ground={462} height={42} />
      {/* Right side: the peacock on its brass lamp, a palm and flowers. */}
      <g className="courtyard-foliage">
        <Standing sprite="palm" x={636} ground={418} height={170} />
      </g>
      <Standing sprite="samai" x={566} ground={440} height={86} />
      <Standing sprite="peacock" x={580} ground={400} height={112} />
      <Standing sprite="flower-pot" x={616} ground={466} height={68} />
      <Standing sprite="lantern" x={534} ground={468} height={40} />
      <Standing sprite="kalash" x={668} ground={470} height={42} />
      {[252, 296, 404, 448].map((dx) => (
        <Standing key={dx} sprite="diya" x={dx} ground={474} height={20} />
      ))}
    </g>
  );
}
