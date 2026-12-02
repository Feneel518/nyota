import type { CSSProperties } from "react";
import { characterOptions, outfitOptions } from "@/lib/appearance";

export type CharacterMotion =
  "idle" | "dance" | "toss" | "henna" | "garland" | "drum" | "ride";

/*
 * Illustrated wedding guest.
 *
 * The figure is drawn in one local coordinate space that the motion CSS
 * depends on: feet rest near y=104, shoulders pivot at (±14, 18), the head
 * turns from the neck at (0, 9) and the eyes blink around y=-4. Keep those
 * anchors when changing the artwork, or arms and heads will swing from the
 * wrong points.
 *
 * Shading comes from a few shared gradients laid over flat fills, so every
 * colour in appearance.ts picks up the same soft, warm light from the left.
 * A thin warm outline around each main shape gives the hand-inked finish.
 */
const INK = "#2b1d22";
const LINE = "#3b1d27";
const GOLD = "#c99a4a";
const GOLD_LIGHT = "#f1d290";
const IRIS = "#4b2c1f";

const outline = {
  stroke: LINE,
  strokeOpacity: 0.32,
  strokeWidth: 0.6,
  strokeLinejoin: "round" as const,
};

function Shading() {
  return (
    <defs>
      {/* Light from the upper left: lifts the near edge, deepens the far edge. */}
      <linearGradient id="nyota-form" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff7e6" stopOpacity=".3" />
        <stop offset=".38" stopColor="#fff7e6" stopOpacity="0" />
        <stop offset=".7" stopColor="#2a1018" stopOpacity="0" />
        <stop offset="1" stopColor="#2a1018" stopOpacity=".28" />
      </linearGradient>
      <linearGradient id="nyota-drop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff7e6" stopOpacity=".14" />
        <stop offset=".5" stopColor="#fff7e6" stopOpacity="0" />
        <stop offset="1" stopColor="#2a1018" stopOpacity=".24" />
      </linearGradient>
      {/* Silk sheen: narrow bright bands that sit on alternate skirt folds. */}
      <linearGradient id="nyota-silk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".45" stopColor="#fff" stopOpacity=".2" />
        <stop offset="1" stopColor="#fff" stopOpacity=".04" />
      </linearGradient>
      <radialGradient id="nyota-cheek">
        <stop offset="0" stopColor="#e2737c" stopOpacity=".36" />
        <stop offset="1" stopColor="#e2737c" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="nyota-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".3" />
        <stop offset=".6" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="nyota-shadow">
        <stop offset="0" stopColor="#3a1f27" stopOpacity=".32" />
        <stop offset="1" stopColor="#3a1f27" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** Zari border: a trim stripe with a running line of tiny gold beads. */
function Border({
  d,
  trim,
  width = 3.2,
  beads = true,
}: {
  d: string;
  trim: string;
  width?: number;
  beads?: boolean;
}) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={GOLD} strokeWidth={width + 1} />
      <path d={d} stroke={trim} strokeWidth={width} />
      {beads && (
        <path
          d={d}
          stroke={GOLD_LIGHT}
          strokeWidth={width * 0.42}
          strokeDasharray="0.1 2.2"
        />
      )}
    </g>
  );
}

/** A small paisley (buta), the classic woven motif. */
function Buta({
  x,
  y,
  fill,
  s = 1,
}: {
  x: number;
  y: number;
  fill: string;
  s?: number;
}) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 2.4C-2.4 2.4-2.6-.9-.5-2.3C.2-2.8 1.2-3 1.4-3.9C2.6-1.2 2.4 2.4 0 2.4Z"
      fill={fill}
    />
  );
}

/** Relaxed hand with a hint of the thumb; drawn for the left arm and mirrored. */
function Hand({ skin }: { skin: string }) {
  return (
    <g>
      <path
        d="M-21.6 52.6Q-22.6 57.4-20.4 60Q-18.2 61.2-16.8 58.6Q-16.2 55.6-17 52.6Z"
        fill={skin}
        {...outline}
      />
      <path
        d="M-17.2 54.4Q-15.6 55.6-16.4 57.4"
        stroke={INK}
        strokeOpacity=".2"
        strokeWidth=".55"
        fill="none"
      />
    </g>
  );
}

export function Character({
  appearance = 0,
  outfit = 0,
  x = 0,
  y = 0,
  scale = 1,
  motion = "idle",
  occasion = "everyday",
  composited = false,
}: {
  appearance?: number;
  outfit?: number;
  x?: number;
  y?: number;
  scale?: number;
  motion?: CharacterMotion;
  occasion?: "everyday" | "sangeet" | "baraat";
  composited?: boolean;
}) {
  if (composited)
    return (
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <foreignObject
          x="-48"
          y="-48"
          width="96"
          height="160"
          overflow="visible"
        >
          <div
            className={`character-sprite sprite-${motion}`}
            style={{ animationDelay: x > 350 ? "-.9s" : "0s" }}
          >
            <svg
              viewBox="-48 -48 96 160"
              width="96"
              height="160"
              overflow="visible"
              fill="none"
            >
              <Character
                appearance={appearance}
                outfit={outfit}
                occasion={occasion}
                motion={motion}
              />
            </svg>
          </div>
        </foreignObject>
      </g>
    );
  const look = characterOptions[appearance] ?? characterOptions[0];
  const attire = outfitOptions[outfit] ?? outfitOptions[0];
  const { skin, hair, style } = look;
  const beard = "beard" in look ? look.beard : undefined;
  const feminine = look.gender === "female";
  const glasses = "glasses" in look && look.glasses;
  const turban = "turban" in look ? look.turban : undefined;
  const saree = attire.shape === "saree";
  // Sarees share the lehenga's blouse, short sleeves and jewellery.
  const flared = attire.shape !== "straight";
  const clothes = occasion === "sangeet" ? attire.sangeet : attire.color;
  const trim = attire.trim;
  const bridal = attire.detail === "bridal";
  const groom = attire.detail === "groom";
  const veil = "veil" in attire ? attire.veil : clothes;
  const safa = "safa" in attire ? attire.safa : "#9a2f49";
  const stole = "stole" in attire ? attire.stole : trim;
  const hem =
    attire.detail === "sash" ? 80 : attire.detail === "waistcoat" ? 62 : 74;
  const skirt = saree
    ? "M-11 30Q0 33 11 30Q15 60 18.4 95Q0 101.6-18.4 95Q-15 60-11 30Z"
    : "M-11 30Q0 33 11 30Q19.6 58 28.6 92Q0 103.4-28.6 92Q-19.6 58-11 30Z";
  const coat = `M-7.4 11Q-14.6 11.8-18.2 16.4Q-19.8 40-18.8 ${hem}Q0 ${hem + 3.6} 18.8 ${hem}Q19.8 40 18.2 16.4Q14.6 11.8 7.4 11Z`;
  const face = feminine
    ? "M-9.8-8Q-10 3-4.4 7.2Q0 9.2 4.4 7.2Q10 3 9.8-8Q9.6-18.6 0-18.8Q-9.6-18.6-9.8-8Z"
    : "M-10.4-8Q-10.6 4-5 8Q0 10.2 5 8Q10.6 4 10.4-8Q10.2-19 0-19.2Q-10.2-19-10.4-8Z";

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      // Each figure keeps its own rhythm, so a crowd never breathes or blinks in unison.
      style={
        {
          "--phase": `${-(((Math.round(x) * 7 + appearance * 13) % 47) / 10)}s`,
        } as CSSProperties
      }
      data-attire={occasion}
      data-outfit={outfit}
      data-appearance={appearance}
      data-cut={flared ? "draped" : "tailored"}
    >
      <Shading />
      <ellipse cx="0" cy="104.5" rx="26" ry="5.2" fill="url(#nyota-shadow)" />
      <g className={`character-body character-${motion}`}>
        {bridal && (
          <g>
            {/* The dupatta worn as a veil falls behind both shoulders. */}
            <path
              d="M-11.6-12Q-19 14-22.6 66L-13.6 64Q-14 24-8 2ZM11.6-12Q19 14 22.6 66L13.6 64Q14 24 8 2Z"
              fill={veil}
              opacity=".9"
              {...outline}
            />
            <path
              d="M-22.2 65Q-19 14-11.8-11M22.2 65Q19 14 11.8-11"
              stroke={GOLD}
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M-22.2 65Q-19 14-11.8-11M22.2 65Q19 14 11.8-11"
              stroke={GOLD_LIGHT}
              strokeWidth="1"
              strokeDasharray="0.1 1.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
        {/* Long hair falls behind the shoulders. */}
        {(style === "waves" || style === "braid" || style === "halfup") && (
          <g>
            <path
              d={
                style === "braid"
                  ? "M-10.4-10Q-13.6 2-11.6 12L-4 9Z"
                  : "M-10.4-10Q-15.4 6-13.6 26Q-12.4 34.6-5.6 32.6L-3 8ZM10.4-10Q14.6 8 12 25Q9.4 31 5.2 27.6L4 6Z"
              }
              fill={hair}
            />
            {style !== "braid" && (
              <path
                d="M-12.4 2Q-12.8 16-10 28M11.6 4Q11.6 16 9 24"
                stroke="#fff"
                strokeOpacity=".1"
                strokeWidth="1"
                fill="none"
              />
            )}
          </g>
        )}
        {(style === "longstraight" ||
          style === "fringe" ||
          style === "longwavy" ||
          style === "lob" ||
          style === "sideswept") && (
          <path
            d={
              style === "lob" || style === "longwavy"
                ? "M-10.8-10Q-14.8 4-13.4 14Q-11.6 18.4-8.4 15.6Q-6.6 18-5.4 13L-3 4ZM10.8-10Q14.8 4 13.4 14Q11.6 18.4 8.4 15.6Q6.6 18 5.4 13L3 4Z"
                : style === "sideswept"
                  ? "M-10.6-12Q-18 4-16 26Q-14 33-8.6 30Q-6 33-3.6 27L-3 4ZM10.4-10Q13.6 6 11.6 18L5 15L4 6Z"
                  : "M-10.4-10Q-13.4 10-12.8 36L-5.4 35Q-5.6 14-3 6ZM10.4-10Q13.4 10 12.8 36L5.4 35Q5.6 14 3 6Z"
            }
            fill={hair}
          />
        )}
        {style === "curly" && (
          <g fill={hair}>
            {[
              [-12.4, -6, 4.8],
              [-14.4, 3, 5.2],
              [-13.6, 12.6, 5],
              [-11, 21, 4.4],
              [12.4, -6, 4.8],
              [14.4, 3, 5.2],
              [13.6, 12.6, 5],
              [11, 20.4, 4.2],
              [-7.6, -15, 4.8],
              [7.6, -15, 4.8],
              [0, -18.6, 5.2],
            ].map(([cx, cy, cr]) => (
              <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={cr} />
            ))}
          </g>
        )}
        {style === "ponytail" && (
          <path
            d="M4-17Q17-19 15.6 1Q15 13 10.6 22Q8.4 9 8.6-3Q8.6-11 3-14Z"
            fill={hair}
          />
        )}
        {style === "chignon" && (
          <g>
            <circle cx="-8" cy="4.4" r="4.8" fill={hair} />
            <g fill="#fffaf0">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle
                  key={i}
                  cx={-8 + Math.cos(1.6 + i * 0.5) * 5.2}
                  cy={4.4 + Math.sin(1.6 + i * 0.5) * 5.2}
                  r="1.1"
                />
              ))}
            </g>
          </g>
        )}

        {flared ? (
          <g>
            {/* Lehenga or saree skirt, with silk folds catching the light. */}
            <path d={skirt} fill={clothes} {...outline} />
            {!saree &&
              [-2, -1, 0, 1, 2].map((i) => (
                <path
                  key={i}
                  d={`M${i * 4 - 1.4} 33Q${i * 8 - 2} 62 ${i * 11 - 3.4} 96L${i * 11 + 2.2} 96.6Q${i * 8 + 2} 62 ${i * 4 + 1.4} 33Z`}
                  fill="url(#nyota-silk)"
                />
              ))}
            <path d={skirt} fill="url(#nyota-form)" />
            <path d={skirt} fill="url(#nyota-drop)" />
            {!saree && (
              <g stroke={INK} strokeOpacity=".14" strokeWidth=".7" fill="none">
                {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
                  <path
                    key={i}
                    d={`M${i * 2.9} 34Q${i * 6.4} 64 ${i * 8.8} ${96 - Math.abs(i) * 0.9}`}
                  />
                ))}
              </g>
            )}
            {attire.detail === "pleats" && (
              <g stroke={trim} strokeOpacity=".7" strokeWidth="1">
                {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((i) => (
                  <path key={i} d={`M${i * 3.4} 35L${i * 9.8} 94`} />
                ))}
              </g>
            )}
            {attire.detail === "tiers" &&
              [54, 74].map((ty, i) => (
                <Border
                  key={ty}
                  d={`M${-16.6 - i * 5.6} ${ty}Q0 ${ty + 7 + i * 2} ${16.6 + i * 5.6} ${ty}`}
                  trim={trim}
                  width={2.2}
                />
              ))}
            {(attire.detail === "floral" || attire.detail === "drape") && (
              <g>
                {[
                  [-8, 46],
                  [7, 50],
                  [-15, 64],
                  [1, 62],
                  [14, 72],
                  [-6, 80],
                  [20, 86],
                  [-21, 84],
                ].map(([bx, by], i) => (
                  <Buta
                    key={i}
                    x={bx}
                    y={by}
                    fill={attire.detail === "floral" ? trim : GOLD_LIGHT}
                    s={attire.detail === "floral" ? 1.1 : 0.75}
                  />
                ))}
              </g>
            )}
            {bridal && (
              <g>
                {/* Kalis: gold panel seams, with rows of woven butas between them */}
                <g stroke={GOLD} strokeOpacity=".75" strokeWidth=".7">
                  {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
                    <path
                      key={i}
                      d={`M${i * 3.1} 34Q${i * 6.6} 64 ${i * 9} ${95 - Math.abs(i) * 0.8}`}
                      fill="none"
                    />
                  ))}
                </g>
                {[42, 52, 62, 72].map((ry, row) =>
                  Array.from({ length: 5 + row }, (_, k) => {
                    const spread = 9 + row * 4.4;
                    const bx = -spread + ((2 * spread) / (4 + row)) * k;
                    return (
                      <Buta
                        key={`${row}-${k}`}
                        x={bx}
                        y={ry + (k % 2) * 2}
                        fill={GOLD_LIGHT}
                        s={0.58 + row * 0.06}
                      />
                    );
                  }),
                )}
                {/* Heavy kalidar hem: two zari bands around a row of motifs */}
                <Border d="M-24.6 79Q0 88.6 24.6 79" trim={trim} width={2} />
                <path
                  d="M-26.4 84.6Q0 95 26.4 84.6"
                  stroke={GOLD}
                  strokeOpacity=".9"
                  strokeWidth="4.6"
                  strokeDasharray="1.8 1.2"
                  fill="none"
                />
              </g>
            )}
            {saree ? (
              <g>
                {/* Front pleats tucked at the waist */}
                <g stroke={trim} strokeOpacity=".55" strokeWidth=".8">
                  {[0, 1.6, 3.2, 4.8].map((px) => (
                    <path key={px} d={`M${px} 34L${px * 1.5 - 2} 97`} />
                  ))}
                </g>
                {[
                  [-10, 60],
                  [-12, 78],
                  [10, 70],
                  [12, 86],
                ].map(([bx, by], i) => (
                  <Buta key={i} x={bx} y={by} fill={trim} s={0.9} />
                ))}
                <Border
                  d="M-17.8 92.4Q0 98.8 17.8 92.4"
                  trim={trim}
                  width={4.4}
                />
              </g>
            ) : (
              <g>
                <Border
                  d="M-27.6 88.6Q0 99.6 27.6 88.6"
                  trim={trim}
                  width={5}
                />
                {/* Scalloped gota edge */}
                <path
                  d={Array.from({ length: 13 }, (_, i) => {
                    const sx = -27 + i * 4.15;
                    const sy =
                      92.4 + Math.sin(((sx + 28) / 56) * Math.PI) * 3.4;
                    return `M${sx} ${sy}q2.07 2.4 4.15 0`;
                  }).join("")}
                  stroke={GOLD}
                  strokeWidth=".9"
                  fill="none"
                />
              </g>
            )}
            {/* Blouse: sloped shoulders, round neckline, fitted waist */}
            <path
              d="M-6.8 11.4Q-11 12.4-13.6 15.6Q-14.2 23.4-11 31Q0 33.6 11 31Q14.2 23.4 13.6 15.6Q11 12.4 6.8 11.4Q0 18.6-6.8 11.4Z"
              fill={clothes}
              {...outline}
            />
            <path
              d="M-6.8 11.4Q-11 12.4-13.6 15.6Q-14.2 23.4-11 31Q0 33.6 11 31Q14.2 23.4 13.6 15.6Q11 12.4 6.8 11.4Q0 18.6-6.8 11.4Z"
              fill="url(#nyota-form)"
            />
            <path
              d="M-6.8 12Q0 19.4 6.8 12"
              stroke={trim}
              strokeWidth="1.5"
              fill="none"
            />
            {/* Kamarbandh: a fine gold waist chain with a small pendant */}
            <path
              d="M-11 31.2Q0 34.4 11 31.2"
              stroke={GOLD}
              strokeWidth="1.3"
              fill="none"
            />
            <path
              d="M-11 31.2Q0 34.4 11 31.2"
              stroke={GOLD_LIGHT}
              strokeWidth=".7"
              strokeDasharray="0.1 1.6"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M0 33.2l1.2 1.6-1.2 1.8-1.2-1.8Z" fill={GOLD} />
            {bridal &&
              [
                [-8, 20],
                [8, 20],
                [-9.6, 27],
                [0, 25.4],
                [9.6, 27],
              ].map(([bx, by], i) => (
                <circle key={i} cx={bx} cy={by} r=".9" fill={GOLD_LIGHT} />
              ))}
          </g>
        ) : (
          <g>
            {/* Churidar, then the long coat over it. */}
            <path
              d="M-11.6 58L-10.2 98H-3.4L-.6 64L1 64L3.6 98H10.4L11.6 58Z"
              fill={outfit === 1 ? "#e3cfa6" : "#efe4cf"}
              {...outline}
            />
            <g stroke={INK} strokeOpacity=".16" strokeWidth=".6" fill="none">
              <path d="M-10.4 88q3.4 1.3 7 0M-10.3 91.6q3.4 1.3 7 0M-10.2 95q3.4 1.3 7 0M3.6 88q3.4 1.3 7 0M3.7 91.6q3.4 1.3 7 0M3.8 95q3.4 1.3 7 0" />
            </g>
            <path d={coat} fill={clothes} {...outline} />
            <path d={coat} fill="url(#nyota-form)" />
            <path d={coat} fill="url(#nyota-drop)" />
            {/* Side vents and the front opening */}
            <path
              d={`M-17.6 ${hem - 12}L-18.6 ${hem}M17.6 ${hem - 12}L18.6 ${hem}`}
              stroke={INK}
              strokeOpacity=".2"
              strokeWidth=".7"
            />
            <Border
              d={`M-18.4 ${hem - 1.4}Q0 ${hem + 2} 18.4 ${hem - 1.4}`}
              trim={trim}
              width={2.6}
            />
            <path d={`M.4 15V${hem + 1}`} stroke={trim} strokeWidth="1.4" />
            {attire.detail !== "waistcoat" && (
              <g fill={GOLD_LIGHT} stroke={GOLD} strokeWidth=".4">
                {[22, 29, 36, 43, 50, 57].map((by) => (
                  <circle key={by} cx="2.1" cy={by} r=".95" />
                ))}
              </g>
            )}
            {/* Mandarin collar with a zari edge */}
            <path
              d="M-7.4 10Q0 13.2 7.4 10L7 14.8Q0 17.6-7 14.8Z"
              fill={clothes}
              {...outline}
            />
            <path
              d="M-7 14.8Q0 17.6 7 14.8"
              stroke={trim}
              strokeWidth="1.2"
              fill="none"
            />
            {attire.detail === "panels" && (
              <g stroke={trim} strokeOpacity=".7" strokeWidth="1">
                <path d={`M-9 18V${hem - 3}M10 18V${hem - 3}`} />
              </g>
            )}
            {attire.detail === "brocade" && (
              <g>
                {[
                  [-12, 24],
                  [-6.4, 33],
                  [-13, 42],
                  [-7, 51],
                  [-12, 60],
                  [7.6, 27],
                  [13, 36],
                  [7.4, 45],
                  [13, 54],
                  [8.4, 64],
                ].map(([bx, by], i) => (
                  <Buta key={i} x={bx} y={by} fill={trim} s={1} />
                ))}
              </g>
            )}
            {attire.detail === "waistcoat" && (
              <g>
                <path
                  d="M-7 15L0 21L7 15L13 19Q14 37 13.6 55L2.6 58L0 53L-2.6 58L-13.6 55Q-14 37-13 19Z"
                  fill="#4e2236"
                  {...outline}
                />
                <path
                  d="M-7 15L0 21L7 15L13 19Q14 37 13.6 55L2.6 58L0 53L-2.6 58L-13.6 55Q-14 37-13 19Z"
                  fill="url(#nyota-form)"
                  stroke={trim}
                  strokeWidth=".9"
                />
                {[
                  [-8, 30],
                  [8, 30],
                  [-8.6, 44],
                  [8.6, 44],
                ].map(([bx, by], i) => (
                  <Buta key={i} x={bx} y={by} fill={trim} s={0.9} />
                ))}
                <g fill={GOLD_LIGHT}>
                  {[27, 35, 43].map((by) => (
                    <circle key={by} cx="0" cy={by} r=".9" />
                  ))}
                </g>
              </g>
            )}
            {attire.detail === "sash" && (
              <g>
                {/* Stole over the left shoulder, falling to the hip */}
                <path
                  d="M-11.6 14.6L18.4 64.4L13.6 72.6L-16.6 22.4Z"
                  fill={trim}
                  {...outline}
                />
                <path
                  d="M-11.6 14.6L18.4 64.4L13.6 72.6L-16.6 22.4Z"
                  fill="url(#nyota-form)"
                />
                <path
                  d="M-11.6 14.6L18.4 64.4M-16.6 22.4L13.6 72.6"
                  stroke={GOLD}
                  strokeWidth="1"
                />
              </g>
            )}
            {groom && (
              <g>
                {/* Self-woven brocade */}
                {[
                  [-12.6, 25],
                  [-7, 34],
                  [-13, 44],
                  [-7.4, 54],
                  [-12.6, 64],
                  [7.6, 27],
                  [13, 37],
                  [7.6, 47],
                  [13, 57],
                  [8, 67],
                ].map(([bx, by], i) => (
                  <Buta key={i} x={bx} y={by} fill={trim} s={0.85} />
                ))}
                {/* Pocket square */}
                <path d="M-12.4 25.4h5.4l-.6 2.6h-4.2Z" fill="#b5283e" />
                <path
                  d="M-11.6 25.4l1.4-2 1.2 2 1.4-1.6.6 1.6"
                  fill="#d24a5c"
                />
              </g>
            )}
            {(attire.detail === "brocade" ||
              attire.detail === "sash" ||
              groom) && (
              /* A long mala of pearls with a single ruby */
              <g>
                <path
                  d="M-6.6 15Q-4 40 0 42Q4 40 6.6 15"
                  stroke="#fff6e6"
                  strokeWidth="1.5"
                  strokeDasharray="0.1 2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path d="M0 41.4l1.6 2-1.6 2.4-1.6-2.4Z" fill="#b53b54" />
              </g>
            )}
            {/* Mojari with a curled toe */}
            <path
              d="M-10.6 97.4Q-15 99-17.6 103.6Q-10 105-3.2 103.8V98Z"
              fill={groom ? GOLD : "#6b3b28"}
              {...outline}
            />
            <path
              d="M3.4 98V103.8Q10 105 17.6 103.6Q15 99 10.6 97.4Z"
              fill={groom ? GOLD : "#6b3b28"}
              {...outline}
            />
            <path
              d="M-14 101H-5M5 101H14"
              stroke={GOLD_LIGHT}
              strokeWidth=".8"
            />
          </g>
        )}

        {attire.detail === "pallu" && (
          <g>
            {/* The pallu falls down the back, behind the arm. */}
            <path
              d="M-14.6 15Q-23.6 42-21 76L-13.4 72Q-14.6 42-10 19Z"
              fill={clothes}
              {...outline}
            />
            <Border d="M-20.6 75Q-22.8 44-15.2 16.6" trim={trim} width={2.4} />
          </g>
        )}

        {/* Arms: sleeve, then forearm, hand and bangles. */}
        {[-1, 1].map((side) => (
          <g
            key={side}
            className={`character-arm ${side < 0 ? "character-arm-left" : "character-arm-right"}`}
          >
            {/* Mirror inside the animated group: a CSS transform would replace it. */}
            <g transform={side > 0 ? "scale(-1 1)" : undefined}>
              {flared ? (
                <>
                  <path
                    d="M-14 15.4Q-19.6 30-20.4 53.4H-16.4Q-15.8 36-11.4 22Z"
                    fill={skin}
                    {...outline}
                  />
                  <path
                    d="M-14 15.4Q-19.6 30-20.4 53.4H-16.4Q-15.8 36-11.4 22Z"
                    fill="url(#nyota-form)"
                    opacity=".6"
                  />
                  <path
                    d="M-13.8 15.2Q-17.8 19-18.8 30.4L-13.4 31.6Q-12.6 23-10.6 19.4Z"
                    fill={clothes}
                    {...outline}
                  />
                  <path
                    d="M-18.8 30.4L-13.4 31.6"
                    stroke={trim}
                    strokeWidth="1.6"
                  />
                  {/* Bangles: gold with a couple of glass ones for colour */}
                  {(bridal
                    ? [40.6, 42.4, 44.2, 46, 47.8, 49.6, 51.4]
                    : [46.4, 48.2, 50, 51.8]
                  ).map((by, i) => (
                    <path
                      key={by}
                      d={`M-20.6 ${by}h4.4`}
                      stroke={
                        bridal
                          ? i % 3 === 1
                            ? "#f6ead8"
                            : i % 3 === 2
                              ? GOLD
                              : "#b3202e"
                          : i === 1
                            ? "#b53b54"
                            : i === 2
                              ? GOLD_LIGHT
                              : GOLD
                      }
                      strokeWidth="1.1"
                      strokeLinecap="round"
                    />
                  ))}
                </>
              ) : (
                <>
                  <path
                    d="M-17.6 15.6Q-22.6 33-22.4 53.2L-15.8 54Q-15 37-11 22.4Z"
                    fill={clothes}
                    {...outline}
                  />
                  <path
                    d="M-17.6 15.6Q-22.6 33-22.4 53.2L-15.8 54Q-15 37-11 22.4Z"
                    fill="url(#nyota-form)"
                  />
                  <path
                    d="M-22.4 51L-15.8 52"
                    stroke={trim}
                    strokeWidth="2.4"
                  />
                </>
              )}
              <Hand skin={skin} />
            </g>
          </g>
        ))}

        {groom && (
          <g>
            {/* Stole around the neck, falling over both shoulders to the knee */}
            {[-1, 1].map((side) => (
              <g key={side} transform={side > 0 ? "scale(-1 1)" : undefined}>
                <path
                  d="M-6.6 11.4Q-15 13-16.4 22Q-17.2 50-16 84L-9.6 85Q-10.4 52-9.6 24Q-9 17-5.4 14Z"
                  fill={stole}
                  {...outline}
                />
                <path
                  d="M-6.6 11.4Q-15 13-16.4 22Q-17.2 50-16 84L-9.6 85Q-10.4 52-9.6 24Q-9 17-5.4 14Z"
                  fill="url(#nyota-form)"
                />
                <path d="M-16 84L-9.6 85" stroke={GOLD} strokeWidth="2" />
                <path
                  d="M-16.2 80.4L-9.8 81.2M-12.8 30Q-13.4 56-12.8 78"
                  stroke={GOLD_LIGHT}
                  strokeOpacity=".7"
                  strokeWidth=".7"
                  fill="none"
                />
              </g>
            ))}
          </g>
        )}
        {bridal && (
          <g>
            {/* Dupatta pinned at the left shoulder, draped over the arm */}
            <path
              d="M-12.4 14Q-20.6 34-21.4 58L-14.6 60Q-14 38-8.6 20Z"
              fill={veil}
              opacity=".78"
            />
            <path d="M-21.4 58L-14.6 60" stroke={GOLD} strokeWidth="2" />
          </g>
        )}
        {attire.detail === "pallu" && (
          <g>
            {/* ...and across the body to the right hip. */}
            <path
              d="M12.6 33.6Q3 30.6-8.8 11.8L-15.4 15.4Q-5 31 11.6 46Z"
              fill={clothes}
              {...outline}
            />
            <path
              d="M12.6 33.6Q3 30.6-8.8 11.8L-15.4 15.4Q-5 31 11.6 46Z"
              fill="url(#nyota-form)"
            />
            <Border d="M11.6 45.4Q-5 30.4-15 15.8" trim={trim} width={2.8} />
          </g>
        )}

        {/* Dupatta: a sheer drape across one shoulder. */}
        {attire.detail === "drape" && (
          <g>
            <path
              d="M-9.4 13.4Q2 26 20.6 77L14.6 88Q0 52-16 21Z"
              fill={trim}
              opacity=".5"
            />
            <path
              d="M-9.4 13.4Q2 26 20.6 77M-16 21Q0 52 14.6 88"
              stroke={GOLD}
              strokeWidth="1"
              strokeDasharray="0.1 2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Neck, with a soft shadow under the jaw */}
        <path
          d={
            feminine
              ? "M-3.2 4V14Q0 17 3.2 14V4Z"
              : "M-3.8 4V14Q0 17.4 3.8 14V4Z"
          }
          fill={skin}
        />
        <path d="M-3.8 6.4Q0 11.6 3.8 6.4V4H-3.8Z" fill={INK} opacity=".12" />
        {flared && (
          <g>
            {/* Layered necklace: a fine chain and a kundan choker */}
            <path
              d="M-4.6 10.6Q0 14.6 4.6 10.6"
              stroke={GOLD}
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M-4.6 10.6Q0 14.6 4.6 10.6"
              stroke="#fff4dc"
              strokeWidth=".7"
              strokeDasharray="0.1 1.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M-6.2 12.6Q0 20.4 6.2 12.6"
              stroke={GOLD}
              strokeWidth=".7"
              fill="none"
            />
            <path d="M0 17.2l1.5 1.9-1.5 2.1-1.5-2.1Z" fill="#b53b54" />
            {bridal && (
              <g>
                {/* Rani haar: a long layered necklace with emerald drops */}
                <path
                  d="M-7.6 13.4Q0 27 7.6 13.4"
                  stroke={GOLD}
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M-7.6 13.4Q0 27 7.6 13.4"
                  stroke="#fff4dc"
                  strokeWidth=".6"
                  strokeDasharray="0.1 1.3"
                  strokeLinecap="round"
                  fill="none"
                />
                {[-4.4, -2, 2, 4.4].map((dx) => (
                  <circle
                    key={dx}
                    cx={dx}
                    cy={20.6 - Math.abs(dx) * 0.9}
                    r=".7"
                    fill="#2f8a6a"
                  />
                ))}
                <path d="M0 22l2 2.4-2 2.8-2-2.8Z" fill={GOLD} />
                <circle cx="0" cy="24.5" r=".8" fill="#2f8a6a" />
              </g>
            )}
          </g>
        )}

        <g className="character-head">
          {style === "bun" && (
            <g>
              <circle cx="7" cy="-17.2" r="6.2" fill={hair} />
              <path
                d="M2-21.2Q7-26 12.8-20.4"
                stroke="url(#nyota-sheen)"
                strokeWidth="2"
                fill="none"
              />
              {/* Gajra: a ring of jasmine buds around the bun. */}
              <g fill="#fffaf0" stroke="#e6dcc4" strokeWidth=".3">
                {Array.from({ length: 9 }, (_, i) => {
                  const a = (i / 9) * Math.PI * 1.4 + 0.2;
                  return (
                    <ellipse
                      key={i}
                      cx={7 + Math.cos(a) * 6.4}
                      cy={-17.2 + Math.sin(a) * 6.4}
                      rx="1.1"
                      ry="1.5"
                      transform={`rotate(${(a * 180) / Math.PI} ${7 + Math.cos(a) * 6.4} ${-17.2 + Math.sin(a) * 6.4})`}
                    />
                  );
                })}
              </g>
            </g>
          )}
          {style === "bob" && (
            <path
              d="M-12.4 5.2L-13-8Q-12.6-21.4 0-21.4Q12.6-21.4 13-8L12.4 5.2Q9.4 6.4 8.2 1Z"
              fill={hair}
            />
          )}
          {/* Ears */}
          <ellipse
            cx="-9.9"
            cy="-4"
            rx="1.8"
            ry="2.7"
            fill={skin}
            {...outline}
          />
          <ellipse
            cx="9.9"
            cy="-4"
            rx="1.8"
            ry="2.7"
            fill={skin}
            {...outline}
          />
          {feminine && (
            <g>
              {/* Jhumkas */}
              {[-10.1, 10.1].map((ex) => (
                <g key={ex}>
                  <circle cx={ex} cy="-.8" r=".9" fill={GOLD} />
                  <path
                    d={`M${ex - 1.8} 3.4Q${ex} -.4 ${ex + 1.8} 3.4Z`}
                    fill={GOLD}
                  />
                  <path
                    d={`M${ex - 1.8} 3.4h3.6`}
                    stroke="#fff4dc"
                    strokeWidth=".6"
                    strokeDasharray="0.1 .9"
                    strokeLinecap="round"
                  />
                  <circle cx={ex} cy="4.2" r=".55" fill="#b53b54" />
                </g>
              ))}
            </g>
          )}
          {/* Face */}
          <path d={face} fill={skin} {...outline} />
          <path d={face} fill="url(#nyota-form)" opacity=".55" />
          <ellipse cx="-5.4" cy=".8" rx="3" ry="2" fill="url(#nyota-cheek)" />
          <ellipse cx="5.4" cy=".8" rx="3" ry="2" fill="url(#nyota-cheek)" />
          {/* Brows: tapered strokes, finer and more arched for women */}
          <path
            d={
              feminine
                ? "M-6.8-8.2Q-4.6-10-1.9-8.8Q-4.4-9.2-6.8-8.2ZM1.9-8.8Q4.6-10 6.8-8.2Q4.4-9.2 1.9-8.8Z"
                : "M-7-8.2Q-4.6-9.8-1.8-8.8L-1.9-8Q-4.6-8.8-7-7.6ZM1.8-8.8Q4.6-9.8 7-8.2L7-7.6Q4.6-8.8 1.9-8Z"
            }
            fill={hair}
            stroke={hair}
            strokeWidth={feminine ? ".45" : ".6"}
            strokeLinejoin="round"
          />
          <g className="character-eyes">
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(${side * 4} -4.2)`}>
                {/* Almond eye: white, a warm brown iris, a catchlight, then the lid */}
                <path d="M-2.3 0Q0-1.9 2.3 0Q0 1.4-2.3 0Z" fill="#fffaf4" />
                <circle cy="-.1" r="1.2" fill={IRIS} />
                <circle cy="-.1" r=".55" fill="#1c1214" />
                <circle cx=".45" cy="-.5" r=".36" fill="#fff" />
                <path
                  d={
                    feminine
                      ? `M-2.5.1Q0-2.3 2.5.1${side < 0 ? "M-2.4-.1L-3.2-.9" : "M2.4-.1L3.2-.9"}`
                      : "M-2.4 0Q0-2 2.4 0"
                  }
                  stroke={INK}
                  strokeWidth={feminine ? ".8" : ".7"}
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M-1.8-1.9Q0-2.9 1.8-1.9"
                  stroke={INK}
                  strokeOpacity=".22"
                  strokeWidth=".45"
                  fill="none"
                />
              </g>
            ))}
          </g>
          {/* Nose: one soft side shadow and the nostril curve */}
          <path
            d="M.4-3Q-.4 0 .2 1.3"
            stroke="#7a3d30"
            strokeOpacity=".32"
            strokeWidth=".65"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-1.4 1.4Q0 2.4 1.4 1.4"
            stroke="#7a3d30"
            strokeOpacity=".4"
            strokeWidth=".6"
            strokeLinecap="round"
            fill="none"
          />
          {feminine && <circle cx="1.6" cy=".9" r=".42" fill={GOLD_LIGHT} />}
          {feminine ? (
            <g>
              <path
                d="M-2.5 3.9Q-1.2 3 0 3.6Q1.2 3 2.5 3.9Q1.3 4.3 0 4.2Q-1.3 4.3-2.5 3.9Z"
                fill="#9e3f4c"
              />
              <path d="M-2.3 4Q0 6.2 2.3 4Q0 4.5-2.3 4Z" fill="#bf5b67" />
              <path
                d="M-.8 4.9Q0 5.3.8 4.9"
                stroke="#fff"
                strokeOpacity=".35"
                strokeWidth=".4"
                fill="none"
              />
            </g>
          ) : (
            <g>
              <path
                d="M-2.4 4.1Q0 5.4 2.4 4.1"
                stroke="#7a4038"
                strokeWidth=".8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M-1.2 5.6Q0 6.1 1.2 5.6"
                stroke="#7a4038"
                strokeOpacity=".3"
                strokeWidth=".5"
                fill="none"
              />
            </g>
          )}

          {/* Front hair */}
          {feminine ? (
            <g>
              <path
                d={
                  style === "bob"
                    ? "M-11.4-5Q-12.8-20.4 0-20.8Q12.8-20.4 11.4-5Q9.2-13.6 1-15.6Q-1.6-10.6-11.4-5Z"
                    : style === "pixie"
                      ? "M-10.8-5.6Q-12.6-20.4 0-21Q12.2-20.4 11-8Q7-15.6-3-14Q-8-12.4-10.8-5.6Z"
                      : style === "fringe"
                        ? "M-10.8-5.4Q-12.2-20.4 0-20.8Q12.2-20.4 10.8-5.4L9.8-10.2Q5.4-12.2 1.6-11.2Q-1.4-12.6-4.6-11.4Q-8-11.6-9.8-10.2Z"
                        : style === "sideswept"
                          ? "M-11.2-4Q-13.4-20.6 1-21Q12.4-20.4 11.2-8Q9-15.4 4-16.2Q-3-15-6.6-9.4Q-8.6-6-11.2-4Z"
                          : style === "updo"
                            ? "M-10.4-7.4Q-11.4-20.6 0-20.8Q11.4-20.6 10.4-7.4Q8.6-15.4 0-16.4Q-8.6-15.4-10.4-7.4Z"
                            : "M-10.6-6.4Q-11.8-20.2 0-20.6Q11.8-20.2 11-6.4Q9.4-14.2 1.2-15.8Q-1.6-11.2-10.6-6.4Z"
                }
                fill={hair}
              />
              {/* Strands and a sheen give the hair weight */}
              <path
                d="M-9-9Q-6-14.6 0-15.4M-6.6-13Q-2.6-16.4 1-16.4M3-16.4Q8-15.4 9.6-9.6"
                stroke="#fff"
                strokeOpacity=".12"
                strokeWidth=".6"
                fill="none"
              />
              <path
                d="M-8-14.6Q-4-19 1.2-18.4"
                stroke="url(#nyota-sheen)"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {!["pixie", "fringe", "sideswept", "updo"].includes(style) && (
                <path
                  d="M1.2-15.8Q1.6-18.6 1-20.4"
                  stroke={INK}
                  strokeOpacity=".35"
                  strokeWidth=".6"
                />
              )}
              {style === "chignon" && (
                <g>
                  {/* Maang tikka from the parting */}
                  <path
                    d="M1-20Q.8-17.6.4-15.6"
                    stroke={GOLD}
                    strokeWidth=".6"
                  />
                  <circle cx=".4" cy="-14.4" r="1.4" fill={GOLD} />
                  <circle cx=".4" cy="-14.4" r=".6" fill="#b53b54" />
                </g>
              )}
              {style === "updo" && (
                <g>
                  {/* Top knot with loose tendrils at the temples */}
                  <circle cx="0" cy="-22.6" r="5.6" fill={hair} />
                  <path
                    d="M-3.6-24.4Q0-27.4 3.8-24.2"
                    stroke="url(#nyota-sheen)"
                    strokeWidth="1.6"
                    fill="none"
                  />
                  <path
                    d="M-10.2-8Q-12.4-2-10.4 3M10.2-8Q12.4-2 10.4 3"
                    stroke={hair}
                    strokeWidth=".9"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              )}
              {style === "sideswept" && (
                <path
                  d="M4-16Q-2-15-6.4-9.6M6-17.4Q0-17.6-5-13"
                  stroke="#fff"
                  strokeOpacity=".14"
                  strokeWidth=".7"
                  fill="none"
                />
              )}
              {style === "halfup" && (
                <g transform="translate(-8.4 -15.2)">
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse
                      key={a}
                      cy="-1.5"
                      rx="1"
                      ry="1.6"
                      fill="#fff4ea"
                      transform={`rotate(${a})`}
                    />
                  ))}
                  <circle r=".8" fill={GOLD} />
                </g>
              )}
            </g>
          ) : turban ? null : (
            <g>
              <path
                d={
                  style === "slick"
                    ? "M-10.8-8Q-11.8-21 0-21.6Q11.8-21 10.8-8Q10-15 5-16.8Q0-17.6-5-16.8Q-10-15-10.8-8Z"
                    : style === "buzz"
                      ? "M-10.6-8.4Q-11-19.6 0-20Q11-19.6 10.6-8.4Q8.4-14.4 0-15Q-8.4-14.4-10.6-8.4Z"
                      : style === "longwavy"
                        ? "M-10.8-6Q-12.6-21 0-21.4Q12.6-21 10.8-6Q9.6-14.6 1-16.2Q-1.6-11.4-10.8-6Z"
                        : style === "fade"
                          ? "M-9.8-11Q-10.6-22-1-23.6Q10.6-23 9.8-11Q8-16.6 1-17.2Q-6-16.6-9.8-11Z"
                          : style === "quiff"
                            ? "M-10.8-7.6Q-12.6-20-4-22.4Q-6-26.6 2-26Q11.6-24 11-8Q9.4-14.6 3-15.4Q-4-13.4-10.8-7.6Z"
                            : style === "part"
                              ? "M-10.8-7.6Q-12.4-20-3-21Q10.6-21.6 11-8Q9.6-15.4-1-15.6Q-6-13.6-10.8-7.6Z"
                              : style === "wavy"
                                ? "M-11-7Q-13.4-21-2-22.6Q4-25 9-21Q13-17 11-8Q8-16 2-16.4Q-6-14.4-11-7Z"
                                : "M-10.8-7.6Q-12.2-20.4-1.4-20.8Q10.4-21.4 11-8Q9.2-14.4 3-15Q-4.4-13.2-10.8-7.6Z"
                }
                fill={hair}
                opacity={style === "buzz" ? 0.85 : 1}
              />
              {style === "slick" && (
                <path
                  d="M-7-16Q-2-19.4 4-18.6M-8.6-12.6Q-3-17 6-16.4M2-20Q7-19 9.4-13"
                  stroke="#fff"
                  strokeOpacity=".16"
                  strokeWidth=".6"
                  fill="none"
                />
              )}
              {style === "fade" && (
                <g>
                  {/* Faded sides */}
                  <path
                    d="M-10.6-12Q-11-8-10.4-4.6L-9.4-5Q-9.6-8.6-9.4-11.4ZM10.6-12Q11-8 10.4-4.6L9.4-5Q9.6-8.6 9.4-11.4Z"
                    fill={hair}
                    opacity=".45"
                  />
                  <path
                    d="M-6-20Q-4-22.4-1-20.6M1-21.6Q4-23 6.4-20M-8-17Q-6-19-3.4-17.8"
                    stroke="#fff"
                    strokeOpacity=".18"
                    strokeWidth=".6"
                    fill="none"
                  />
                </g>
              )}
              {/* Sideburns */}
              <path
                d="M-10.6-8.4L-10.2-3.6L-9.2-3.8L-9.4-9ZM10.6-8.4L10.2-3.6L9.2-3.8L9.4-9Z"
                fill={hair}
              />
              {style === "part" && (
                <path
                  d="M-4.6-20.6Q-5.6-18-4.4-15.4"
                  stroke={INK}
                  strokeOpacity=".4"
                  strokeWidth=".6"
                  fill="none"
                />
              )}
              {style === "wavy" && (
                <path
                  d="M-8-15Q-5-18-2-15.6Q1-18.6 4-16"
                  stroke={INK}
                  strokeOpacity=".3"
                  strokeWidth=".6"
                  fill="none"
                />
              )}
              {style === "manbun" && (
                <circle cx="1" cy="-22.4" r="4.2" fill={hair} />
              )}
              {style === "curls" && (
                <g fill={hair}>
                  {[
                    [-9, -15],
                    [-5, -19.6],
                    [1, -21.2],
                    [6.6, -19.6],
                    [9.8, -15],
                  ].map(([cx, cy]) => (
                    <circle key={cx} cx={cx} cy={cy} r="3.6" />
                  ))}
                </g>
              )}
              <path
                d="M-7-15.4Q-2.6-19.4 3.6-18.6"
                stroke="url(#nyota-sheen)"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {turban && (
            <g>
              {/* Dastar: a peaked turban wrapped in layered folds */}
              <path
                d="M-11.8-6.4Q-13.6-21-3-25.8Q1-27.4 5-25.6Q13.6-21 11.8-6.4Q6-11.6 0-11.4Q-6-11.6-11.8-6.4Z"
                fill={turban}
                {...outline}
              />
              <path
                d="M-11.8-6.4Q-13.6-21-3-25.8Q1-27.4 5-25.6Q13.6-21 11.8-6.4Q6-11.6 0-11.4Q-6-11.6-11.8-6.4Z"
                fill="url(#nyota-form)"
              />
              <path
                d="M-11-9.4Q-2-17 10-20.6M-11.6-13.6Q-4-21 7.4-24.2M-10.6-8Q0-13.8 11.2-9M0-11.4Q-1.4-19 1.6-26.6"
                stroke="#fff"
                strokeOpacity=".2"
                strokeWidth=".8"
                fill="none"
              />
            </g>
          )}
          {glasses && (
            <g stroke="#3b2a2a" strokeWidth=".65" fill="#fff" fillOpacity=".12">
              {/* Thin rounded frames */}
              <rect x="-7.1" y="-6.4" width="6" height="4.6" rx="1.8" />
              <rect x="1.1" y="-6.4" width="6" height="4.6" rx="1.8" />
              <path
                d="M-1.1-4.8Q0-5.6 1.1-4.8M-7.1-5L-9.6-5.6M7.1-5L9.6-5.6"
                fill="none"
              />
            </g>
          )}
          {bridal && (
            <g>
              {/* Veil over the head, framing the face, with a zari edge */}
              <path
                d="M-12.4-3Q-14.6-24.6 0-25Q14.6-24.6 12.4-3Q11.4-17 0-18.6Q-11.4-17-12.4-3Z"
                fill={veil}
                opacity=".88"
                {...outline}
              />
              <path
                d="M-12.4-3Q-11.4-17 0-18.6Q11.4-17 12.4-3"
                stroke={GOLD}
                strokeWidth="1.8"
                fill="none"
              />
              <path
                d="M-12.4-3Q-11.4-17 0-18.6Q11.4-17 12.4-3"
                stroke={GOLD_LIGHT}
                strokeWidth=".8"
                strokeDasharray="0.1 1.6"
                strokeLinecap="round"
                fill="none"
              />
              {/* Maang tikka and nath */}
              <path d="M0-18.4V-14.6" stroke={GOLD} strokeWidth=".6" />
              <circle cx="0" cy="-13.4" r="1.6" fill={GOLD} />
              <circle cx="0" cy="-13.4" r=".7" fill="#2f8a6a" />
              <circle
                cx="2.4"
                cy="1.8"
                r="1.7"
                stroke={GOLD}
                strokeWidth=".55"
                fill="none"
              />
              <path
                d="M4 1.6Q7.4 0 9.6-1.6"
                stroke={GOLD_LIGHT}
                strokeWidth=".4"
                strokeDasharray="0.1 .8"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}
          {groom && occasion !== "baraat" && !turban && (
            <g>
              {/* Safa with a jewelled brooch */}
              <path
                d="M-12.2-9.4Q-14-24.6 0-25.8Q14-24.6 12.2-9.4Q6-14.4 0-14Q-6-14.4-12.2-9.4Z"
                fill={safa}
                {...outline}
              />
              <path
                d="M-12.2-9.4Q-14-24.6 0-25.8Q14-24.6 12.2-9.4Q6-14.4 0-14Q-6-14.4-12.2-9.4Z"
                fill="url(#nyota-form)"
              />
              <path
                d="M-11.6-12.4Q-1-21 11.4-17M-12-16.6Q0-24 10.4-21.6M-9.6-21.4Q1-26 8-24.4"
                stroke="#fff"
                strokeOpacity=".28"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M-12-10.2Q0-15.2 12-10.2"
                stroke={GOLD}
                strokeWidth="1.2"
                fill="none"
              />
              <path d="M4.2-26Q2-33 6-35.4Q7.6-31 5.4-25.6Z" fill="#fff6dc" />
              <circle cx="4.2" cy="-22.2" r="2.2" fill={GOLD} />
              <circle cx="4.2" cy="-22.2" r="1" fill="#b53b54" />
            </g>
          )}
          {beard && (
            <g className="character-beard" data-beard={beard} fill={hair}>
              {beard === "goatee" ? (
                <path d="M-2.8 4.6Q0 5.4 2.8 4.6L2.4 9.4Q0 11.2-2.4 9.4Z" />
              ) : beard === "moustache" ? (
                <path d="M-5.6 2.6Q-2.6.4 0 1.8Q2.6.4 5.6 2.6Q6.8 3.2 7.2 1.6Q6.6 5 3.2 3.8Q1.4 3.2 0 3.3Q-1.4 3.2-3.2 3.8Q-6.6 5-7.2 1.6Q-6.8 3.2-5.6 2.6Z" />
              ) : (
                <path
                  opacity={beard === "short" ? ".5" : ".95"}
                  d={
                    beard === "full"
                      ? "M-10.4-4Q-10.6 8-3 12.4Q0 13.6 3 12.4Q10.6 8 10.4-4Q8.6 3.6 4 5Q0 6.2-4 5Q-8.6 3.6-10.4-4Z"
                      : beard === "tapered"
                        ? "M-10.4-4Q-9.6 6-1.6 11.6H1.6Q9.6 6 10.4-4Q8.6 3.6 4 5Q0 6.2-4 5Q-8.6 3.6-10.4-4Z"
                        : beard === "rounded"
                          ? "M-10.4-4Q-10.6 7.6-3.4 10.4Q0 11.6 3.4 10.4Q10.6 7.6 10.4-4Q8.6 3.6 4 5Q0 6.2-4 5Q-8.6 3.6-10.4-4Z"
                          : "M-10.4-4Q-10.4 5.4-4.2 8.2Q0 10 4.2 8.2Q10.4 5.4 10.4-4Q8.6 3.2 4 4.6Q0 5.8-4 4.6Q-8.6 3.2-10.4-4Z"
                  }
                />
              )}
              {beard !== "moustache" && (
                <path d="M-4.4 2.6Q-2 .8 0 2Q2 .8 4.4 2.6Q2.2 3.6 0 3Q-2.2 3.6-4.4 2.6Z" />
              )}
            </g>
          )}

          {occasion === "baraat" && !turban && (
            <g>
              {/* Safa with a jewelled kalgi and plume */}
              <path
                d="M-12.2-9.4Q-14-24.6 0-25.8Q14-24.6 12.2-9.4Q6-14.4 0-14Q-6-14.4-12.2-9.4Z"
                fill={safa}
                {...outline}
              />
              <path
                d="M-12.2-9.4Q-14-24.6 0-25.8Q14-24.6 12.2-9.4Q6-14.4 0-14Q-6-14.4-12.2-9.4Z"
                fill="url(#nyota-form)"
              />
              <path
                d="M-11.6-12.4Q-1-21 11.4-17M-12-16.6Q0-24 10.4-21.6M-9.6-21.4Q1-26 8-24.4"
                stroke={GOLD_LIGHT}
                strokeWidth="1.1"
                fill="none"
              />
              <path
                d="M3.6-23.6Q-.6-38 5.6-40.6Q9.6-35.6 4.8-23.6Z"
                fill="#fff6dc"
                {...outline}
              />
              <circle cx="4.2" cy="-22.2" r="2.4" fill={GOLD} />
              <circle cx="4.2" cy="-22.2" r="1.1" fill="#3f8f7a" />
              <path
                d="M-1.6-21v4M1-21.4v4.6M10-19.4v4"
                stroke="#fff4d6"
                strokeWidth=".9"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>

        {style === "longstraight" && (
          <g>
            {/* Two sleek locks fall forward over the shoulders */}
            <path
              d="M-10.4-6Q-13 12-11.4 34L-7.6 33Q-9 12-7.4-4Z"
              fill={hair}
            />
            <path d="M10.4-6Q13 12 11.4 34L7.6 33Q9 12 7.4-4Z" fill={hair} />
            <path
              d="M-10.8 4Q-11.4 18-10 30M10.8 4Q11.4 18 10 30"
              stroke="#fff"
              strokeOpacity=".14"
              strokeWidth=".7"
              fill="none"
            />
          </g>
        )}
        {style === "sidebraid" && (
          <g>
            {/* A loose braid over the right shoulder, threaded with jasmine */}
            <path d="M8-12Q12-2 9.6 6L6 4Z" fill={hair} />
            {[6, 12, 18, 24, 30, 36].map((by, i) => (
              <ellipse
                key={by}
                cx={10.6 + (i % 2 ? -0.8 : 0.4) + i * 0.3}
                cy={by}
                rx="3.4"
                ry="3.9"
                fill={hair}
              />
            ))}
            {[9, 21, 33].map((by) => (
              <circle
                key={by}
                cx={12.6 + by * 0.03}
                cy={by}
                r="1.2"
                fill="#fffaf0"
              />
            ))}
            <path d="M12.8 40.4l1.4 4.4-1.4 2.4-1.4-2.4Z" fill={GOLD} />
          </g>
        )}
        {style === "braid" && (
          <g fill={hair}>
            {[8, 14, 20, 26, 32, 38].map((by, i) => (
              <ellipse
                key={by}
                cx={-11.2 + (i % 2 ? 0.8 : -0.4)}
                cy={by}
                rx="3.4"
                ry="3.9"
              />
            ))}
            <path d="M-11.6 42.6l1.6 5-1.6 2.6-1.6-2.6Z" fill={GOLD} />
          </g>
        )}

        {occasion === "sangeet" && (
          <g className="sequin-work">
            {Array.from({ length: flared ? 22 : 12 }, (_, i) => (
              <path
                key={i}
                className={i % 5 === 0 ? "dress-sparkle" : undefined}
                style={{ animationDelay: `${-(i % 7) * 0.6}s` }}
                transform={
                  flared
                    ? `translate(${-20 + ((i * 7.3) % 40)} ${44 + ((i * 11) % 48)})`
                    : `translate(${-12 + ((i * 5.1) % 24)} ${22 + ((i * 9) % 44)})`
                }
                d="M0-2.2L.7-.7L2.2 0L.7.7L0 2.2L-.7.7L-2.2 0L-.7-.7Z"
                fill={i % 3 ? "#fff4ce" : "#d6efff"}
              />
            ))}
          </g>
        )}

        {occasion === "baraat" && (
          <g>
            {/* Brocade sherwani panels and the groom's pearl mala */}
            <path
              d="M-10.6 15L-14.4 70L-7 76L-3 17M8.6 15L17.6 66L23.6 70L15.6 17"
              fill="#8e2f47"
              stroke={GOLD}
              strokeWidth="1"
            />
            <g fill={GOLD}>
              {[28, 40, 52, 64].map((by) => (
                <path key={by} d={`M0 ${by - 2.6}l2.6 2.6-2.6 2.6-2.6-2.6Z`} />
              ))}
            </g>
            <path
              d="M-6.4 13Q0 32 6.8 13M-6.4 16Q0 40 6.8 16"
              stroke="#fff3d6"
              strokeWidth="1.2"
              strokeDasharray="0.1 1.8"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}
      </g>
    </g>
  );
}
