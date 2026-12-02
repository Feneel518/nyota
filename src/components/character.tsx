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
 */
const INK = "#2b1d22";
const GOLD = "#c99a4a";
const GOLD_LIGHT = "#f1d290";

function Shading() {
  return (
    <defs>
      {/* Light from the upper left: lifts the near edge, deepens the far edge. */}
      <linearGradient id="nyota-form" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff7e6" stopOpacity=".28" />
        <stop offset=".38" stopColor="#fff7e6" stopOpacity="0" />
        <stop offset=".7" stopColor="#2a1018" stopOpacity="0" />
        <stop offset="1" stopColor="#2a1018" stopOpacity=".3" />
      </linearGradient>
      <linearGradient id="nyota-drop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff7e6" stopOpacity=".16" />
        <stop offset=".45" stopColor="#fff7e6" stopOpacity="0" />
        <stop offset="1" stopColor="#2a1018" stopOpacity=".26" />
      </linearGradient>
      <radialGradient id="nyota-cheek">
        <stop offset="0" stopColor="#e0727a" stopOpacity=".42" />
        <stop offset="1" stopColor="#e0727a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="nyota-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".26" />
        <stop offset=".5" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="nyota-shadow">
        <stop offset="0" stopColor="#3a1f27" stopOpacity=".3" />
        <stop offset="1" stopColor="#3a1f27" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A narrow embroidered band: a trim stripe with a line of tiny gold beads. */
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
      <path d={d} stroke={trim} strokeWidth={width} />
      {beads && (
        <path
          d={d}
          stroke={GOLD_LIGHT}
          strokeWidth={width * 0.42}
          strokeDasharray="0.1 2.4"
        />
      )}
    </g>
  );
}

function Hand({ cx, cy, skin }: { cx: number; cy: number; skin: string }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="3.1" ry="3.9" fill={skin} />
      <path
        d={`M${cx - 1.6} ${cy + 1.6}q1.6 1.4 3.2 0`}
        stroke={INK}
        strokeOpacity=".22"
        strokeWidth=".6"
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
  const saree = attire.shape === "saree";
  // Sarees share the lehenga's blouse, short sleeves and jewellery.
  const flared = attire.shape !== "straight";
  const clothes = occasion === "sangeet" ? attire.sangeet : attire.color;
  const trim = attire.trim;
  const skirt = saree
    ? "M-12.5 30Q0 33 12.5 30L18.6 95Q0 102-18.6 95Z"
    : "M-12.5 30Q0 33 12.5 30L29 92Q0 104-29 92Z";
  const hem =
    attire.detail === "sash" ? 80 : attire.detail === "waistcoat" ? 60 : 72;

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
      <ellipse cx="0" cy="104.5" rx="27" ry="5.5" fill="url(#nyota-shadow)" />
      <g className={`character-body character-${motion}`}>
        {/* Long hair and braids fall behind the shoulders. */}
        {(style === "waves" || style === "braid" || style === "halfup") && (
          <path
            d={
              style === "braid"
                ? "M-11-10Q-14 2-12 12L-4 9Z"
                : "M-11-10Q-16 6-14 27Q-12 36-5 33L-3 8ZM11-10Q15 8 12 24Q9 30 5 27L4 6Z"
            }
            fill={hair}
          />
        )}
        {style === "curly" && (
          <g fill={hair}>
            {[
              [-13, -6, 5],
              [-15, 3, 5.4],
              [-14, 13, 5.2],
              [-11, 22, 4.6],
              [13, -6, 5],
              [15, 3, 5.4],
              [14, 13, 5.2],
              [11, 21, 4.4],
              [-8, -15, 5],
              [8, -15, 5],
              [0, -19, 5.4],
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
            <circle cx="-8.4" cy="4.6" r="5" fill={hair} />
            <g fill="#fffaf0">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle
                  key={i}
                  cx={-8.4 + Math.cos(1.6 + i * 0.5) * 5.4}
                  cy={4.6 + Math.sin(1.6 + i * 0.5) * 5.4}
                  r="1.1"
                />
              ))}
            </g>
          </g>
        )}

        {flared ? (
          <g>
            {/* Lehenga or anarkali: a fitted bodice over a full, pleated skirt. */}
            <path d={skirt} fill={clothes} />
            <path d={skirt} fill="url(#nyota-form)" />
            <path d={skirt} fill="url(#nyota-drop)" />
            <g
              stroke={INK}
              strokeOpacity=".16"
              strokeWidth=".8"
              fill="none"
              opacity={saree ? 0 : 1}
            >
              {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d={`M${i * 3.2} 34Q${i * 6.5} 64 ${i * 8.6} ${96 - Math.abs(i) * 0.9}`}
                />
              ))}
            </g>
            {attire.detail === "pleats" && (
              <g stroke={trim} strokeOpacity=".75" strokeWidth="1.1">
                {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((i) => (
                  <path key={i} d={`M${i * 3.6} 35L${i * 9.6} 94`} />
                ))}
              </g>
            )}
            {attire.detail === "tiers" &&
              [52, 72].map((ty, i) => (
                <Border
                  key={ty}
                  d={`M${-17 - i * 5} ${ty}Q0 ${ty + 7 + i * 2} ${17 + i * 5} ${ty}`}
                  trim={trim}
                  width={2.4}
                />
              ))}
            {attire.detail === "floral" && (
              <g fill={trim}>
                {[
                  [-9, 46],
                  [8, 52],
                  [-16, 66],
                  [0, 64],
                  [15, 74],
                  [-6, 82],
                  [20, 88],
                  [-22, 86],
                ].map(([bx, by]) => (
                  <g key={`${bx}${by}`} transform={`translate(${bx} ${by})`}>
                    {[0, 72, 144, 216, 288].map((r) => (
                      <ellipse
                        key={r}
                        cy="-1.6"
                        rx=".9"
                        ry="1.6"
                        transform={`rotate(${r})`}
                        opacity=".85"
                      />
                    ))}
                    <circle r=".8" fill={GOLD_LIGHT} />
                  </g>
                ))}
              </g>
            )}
            {/* Heavy embroidered hem, then a fine gold edge. */}
            {saree ? (
              <g>
                {/* Front pleats tucked at the waist */}
                <g stroke={trim} strokeOpacity=".55" strokeWidth=".8">
                  {[0, 1.6, 3.2, 4.8].map((px) => (
                    <path key={px} d={`M${px} 34L${px * 1.5 - 2} 97`} />
                  ))}
                </g>
                <Border d="M-18 92.4Q0 99 18 92.4" trim={trim} width={4.6} />
              </g>
            ) : (
              <g>
                <Border d="M-28 89Q0 100 28 89" trim={trim} width={5.4} />
                <path
                  d="M-29 92.5Q0 104 29 92.5"
                  stroke={GOLD}
                  strokeWidth="1"
                  fill="none"
                />
              </g>
            )}
            {/* Bodice */}
            <path
              d="M-8 12L-15.5 15.5Q-16.5 24-13 32H13Q16.5 24 15.5 15.5L8 12Q0 19-8 12Z"
              fill={clothes}
            />
            <path
              d="M-8 12L-15.5 15.5Q-16.5 24-13 32H13Q16.5 24 15.5 15.5L8 12Q0 19-8 12Z"
              fill="url(#nyota-form)"
            />
            <Border d="M-13 31.2Q0 34.4 13 31.2" trim={trim} width={2.6} />
            <path
              d="M-8 12.6Q0 19.8 8 12.6"
              stroke={trim}
              strokeWidth="1.6"
              fill="none"
            />
          </g>
        ) : (
          <g>
            {/* Churidar, then the long coat over it. */}
            <path
              d="M-12 58L-10.5 98H-3.4L-.6 64L1 64L3.6 98H10.6L12 58Z"
              fill={outfit === 1 ? "#e3cfa6" : "#efe4cf"}
            />
            <g stroke={INK} strokeOpacity=".18" strokeWidth=".7" fill="none">
              <path d="M-10.6 90q3.4 1.4 7 0M-10.5 94q3.4 1.4 7 0M3.6 90q3.4 1.4 7 0M3.7 94q3.4 1.4 7 0" />
            </g>
            <path
              d={`M-7.5 11.5L-18 16Q-20 40-18.5 ${hem}Q0 ${hem + 3.5} 18.5 ${hem}Q20 40 18 16L7.5 11.5Z`}
              fill={clothes}
            />
            <path
              d={`M-7.5 11.5L-18 16Q-20 40-18.5 ${hem}Q0 ${hem + 3.5} 18.5 ${hem}Q20 40 18 16L7.5 11.5Z`}
              fill="url(#nyota-form)"
            />
            <path
              d={`M-7.5 11.5L-18 16Q-20 40-18.5 ${hem}Q0 ${hem + 3.5} 18.5 ${hem}Q20 40 18 16L7.5 11.5Z`}
              fill="url(#nyota-drop)"
            />
            <Border
              d={`M-18.2 ${hem - 1.6}Q0 ${hem + 1.9} 18.2 ${hem - 1.6}`}
              trim={trim}
              width={3}
            />
            {/* Placket and mandarin collar */}
            <path d={`M.4 15V${hem + 1}`} stroke={trim} strokeWidth="1.4" />
            {attire.detail !== "waistcoat" && (
              <g fill={GOLD_LIGHT} stroke={GOLD} strokeWidth=".4">
                {[22, 30, 38, 46, 54].map((by) => (
                  <circle key={by} cx="2.1" cy={by} r="1" />
                ))}
              </g>
            )}
            <path
              d="M-7.6 10.4Q0 13.6 7.6 10.4L7.2 15Q0 17.8-7.2 15Z"
              fill={clothes}
              stroke={trim}
              strokeWidth="1.1"
            />
            {attire.detail === "brocade" && (
              <g fill={trim} opacity=".8">
                {[
                  [-12, 24],
                  [-6, 34],
                  [-13, 44],
                  [-7, 54],
                  [-12, 64],
                  [7, 26],
                  [13, 36],
                  [7, 46],
                  [13, 56],
                  [8, 66],
                ].map(([bx, by]) => (
                  <path
                    key={`${bx}${by}`}
                    d={`M${bx} ${by - 1.8}l1.4 1.8-1.4 1.8-1.4-1.8Z`}
                  />
                ))}
              </g>
            )}
            {attire.detail === "panels" && (
              <g stroke={trim} strokeOpacity=".7" strokeWidth="1">
                <path d={`M-9 18V${hem - 3}M10 18V${hem - 3}`} />
              </g>
            )}
            {attire.detail === "waistcoat" && (
              <g>
                <path
                  d="M-7 15L0 21L7 15L13 19Q14 37 13.5 53L2.5 56L0 51L-2.5 56L-13.5 53Q-14 37-13 19Z"
                  fill="#4e2236"
                />
                <path
                  d="M-7 15L0 21L7 15L13 19Q14 37 13.5 53L2.5 56L0 51L-2.5 56L-13.5 53Q-14 37-13 19Z"
                  fill="url(#nyota-form)"
                  stroke={trim}
                  strokeWidth="1"
                />
                <g fill={GOLD_LIGHT}>
                  {[27, 35, 43].map((by) => (
                    <circle key={by} cx="0" cy={by} r=".9" />
                  ))}
                </g>
              </g>
            )}
            {attire.detail === "sash" && (
              <g>
                <path
                  d="M-12 15L18 64L13.5 72L-16.5 23Z"
                  fill={trim}
                  opacity=".9"
                />
                <path
                  d="M-12 15L18 64M-16.5 23L13.5 72"
                  stroke={GOLD}
                  strokeWidth=".8"
                />
              </g>
            )}
            {/* Mojari with a curled toe */}
            <path
              d="M-10.8 97.4Q-15 99-17.6 103.6Q-10 105-3.2 103.8V98Z"
              fill="#6b3b28"
            />
            <path
              d="M3.4 98V103.8Q10 105 17.6 103.6Q15 99 10.8 97.4Z"
              fill="#6b3b28"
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
              d="M-15.6 15Q-24.6 42-22 76L-14.4 72Q-15.6 42-10.6 19Z"
              fill={clothes}
            />
            <Border d="M-21.6 75Q-23.8 44-16 16.6" trim={trim} width={2.6} />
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
                    d="M-16.5 15.5Q-22.4 33.8-22.6 53H-17.4Q-16.4 38-11.6 24Z"
                    fill={skin}
                  />
                  <path
                    d="M-16.5 15.5Q-21 25-21.6 33.6L-15.4 35Q-13.8 27-10.6 21.6Z"
                    fill={clothes}
                  />
                  <path
                    d="M-21.6 33.6L-15.4 35"
                    stroke={trim}
                    strokeWidth="1.6"
                  />
                  <path
                    d="M-22.8 48.6h5.6M-22.8 50.8h5.6"
                    stroke={GOLD}
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <path
                    d="M-17.8 15.6Q-23.4 34-23.6 52.6L-16.4 54Q-15.4 37-11.2 22.4Z"
                    fill={clothes}
                  />
                  <path
                    d="M-17.8 15.6Q-23.4 34-23.6 52.6L-16.4 54Q-15.4 37-11.2 22.4Z"
                    fill="url(#nyota-form)"
                  />
                  <path
                    d="M-23.5 50.4L-16.6 51.8"
                    stroke={trim}
                    strokeWidth="2.6"
                  />
                </>
              )}
              <Hand cx={-20} cy={56.4} skin={skin} />
            </g>
          </g>
        ))}

        {attire.detail === "pallu" && (
          <g>
            {/* Pallu: across the waist, over the left shoulder and down the back. */}
            <path
              d="M13 33.6Q3 30.6-9.4 11.8L-16.2 15.4Q-5 31 12 46Z"
              fill={clothes}
            />
            <path
              d="M13 33.6Q3 30.6-9.4 11.8L-16.2 15.4Q-5 31 12 46Z"
              fill="url(#nyota-form)"
            />
            <Border d="M12 45.4Q-5 30.4-15.8 15.8" trim={trim} width={3} />
          </g>
        )}
        {/* Dupatta: a sheer drape across one shoulder. */}
        {attire.detail === "drape" && (
          <g>
            <path
              d="M-10 13.4Q2 26 21 77L15 88Q0 52-16.8 21Z"
              fill={trim}
              opacity=".55"
            />
            <path
              d="M-10 13.4Q2 26 21 77M-16.8 21Q0 52 15 88"
              stroke={GOLD}
              strokeWidth=".9"
              strokeDasharray="0.1 2.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Neck */}
        <path d="M-3.6 4V14Q0 17.6 3.6 14V4Z" fill={skin} />
        <path d="M-3.6 9.5Q0 12 3.6 9.5V4H-3.6Z" fill={INK} opacity=".1" />
        {flared && (
          <g>
            <path
              d="M-6.6 12.6Q0 20.4 6.6 12.6"
              stroke={GOLD}
              strokeWidth="1.1"
              fill="none"
            />
            <path d="M0 17.4l1.6 2-1.6 2.2-1.6-2.2Z" fill="#b53b54" />
          </g>
        )}

        <g className="character-head">
          {style === "bun" && (
            <g>
              <circle cx="7.4" cy="-17.6" r="6.6" fill={hair} />
              <path
                d="M2 -21.6Q7.4 -26.6 13.4 -20.8"
                stroke="url(#nyota-sheen)"
                strokeWidth="2"
                fill="none"
              />
              {/* Gajra: a ring of jasmine buds around the bun. */}
              <g fill="#fffaf0">
                {Array.from({ length: 9 }, (_, i) => {
                  const a = (i / 9) * Math.PI * 1.4 + 0.2;
                  return (
                    <circle
                      key={i}
                      cx={7.4 + Math.cos(a) * 6.8}
                      cy={-17.6 + Math.sin(a) * 6.8}
                      r="1.2"
                    />
                  );
                })}
              </g>
            </g>
          )}
          {style === "bob" && (
            <path
              d="M-12.8 5.4L-13.4-8Q-13-21.6 0-21.6Q13-21.6 13.4-8L12.8 5.4Q9.6 6.6 8.4 1Z"
              fill={hair}
            />
          )}
          {/* Ears */}
          <ellipse cx="-10.2" cy="-4" rx="1.9" ry="2.8" fill={skin} />
          <ellipse cx="10.2" cy="-4" rx="1.9" ry="2.8" fill={skin} />
          {feminine && (
            <g fill={GOLD}>
              {[-10.4, 10.4].map((ex) => (
                <g key={ex}>
                  <circle cx={ex} cy="-.6" r=".9" />
                  <path d={`M${ex - 1.8} 3.6Q${ex} -.2 ${ex + 1.8} 3.6Z`} />
                  <circle cx={ex} cy="4.4" r=".6" fill={GOLD_LIGHT} />
                </g>
              ))}
            </g>
          )}
          {/* Face */}
          <path
            d="M-10.4-8Q-10.6 3.6-4.4 7.4Q0 9.6 4.4 7.4Q10.6 3.6 10.4-8Q10.2-19 0-19Q-10.2-19-10.4-8Z"
            fill={skin}
          />
          <path
            d="M-10.4-8Q-10.6 3.6-4.4 7.4Q0 9.6 4.4 7.4Q10.6 3.6 10.4-8Q10.2-19 0-19Q-10.2-19-10.4-8Z"
            fill="url(#nyota-form)"
            opacity=".7"
          />
          <ellipse
            cx="-5.6"
            cy=".6"
            rx="3.2"
            ry="2.2"
            fill="url(#nyota-cheek)"
          />
          <ellipse
            cx="5.6"
            cy=".6"
            rx="3.2"
            ry="2.2"
            fill="url(#nyota-cheek)"
          />
          {/* Brows */}
          <path
            d="M-6.8-8.2Q-4.4-9.8-1.9-8.6M1.9-8.6Q4.4-9.8 6.8-8.2"
            stroke={hair}
            strokeWidth={feminine ? ".85" : "1.25"}
            strokeLinecap="round"
            fill="none"
          />
          <g className="character-eyes">
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(${side * 4.1} -4.2)`}>
                <ellipse rx="1.6" ry="1.25" fill={INK} />
                <circle cx=".5" cy="-.45" r=".45" fill="#fff" />
                <path
                  d={
                    feminine
                      ? `M-2.2-.6Q0-2.4 2.2-.6${side < 0 ? "L-2.9-1.4" : "L2.9-1.4"}`
                      : "M-2.1-.7Q0-2.1 2.1-.7"
                  }
                  stroke={INK}
                  strokeWidth=".7"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ))}
          </g>
          <path
            d="M.2-2.6Q-.8 .6.9 1.3"
            stroke="#6a3328"
            strokeOpacity=".4"
            strokeWidth=".7"
            strokeLinecap="round"
            fill="none"
          />
          {feminine ? (
            <path d="M-2.3 3.7Q0 5.6 2.3 3.7Q0 4.3-2.3 3.7Z" fill="#b1495a" />
          ) : (
            <path
              d="M-2.2 4.1Q0 5.3 2.2 4.1"
              stroke="#7a4038"
              strokeWidth=".8"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Front hair */}
          {feminine ? (
            <g>
              <path
                d={
                  style === "bob"
                    ? "M-11.6-5Q-13-20.4 0-20.8Q13-20.4 11.6-5Q9.4-13.6 1-15.6Q-1.6-10.6-11.6-5Z"
                    : style === "pixie"
                      ? "M-11-5.6Q-12.8-20.4 0-21Q12.4-20.4 11.2-8Q7-15.6-3-14Q-8-12.4-11-5.6Z"
                      : "M-11-6.4Q-12.2-20.2 0-20.6Q12.2-20.2 11.4-6.4Q9.6-14.2 1.2-15.8Q-1.6-11.2-11-6.4Z"
                }
                fill={hair}
              />
              <path
                d="M-8-14.6Q-4-19 1.2-18.4"
                stroke="url(#nyota-sheen)"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {style !== "pixie" && (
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
              {style === "halfup" && (
                <g transform="translate(-8.6 -15.4)">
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
          ) : (
            <g>
              <path
                d={
                  style === "quiff"
                    ? "M-10.8-7.6Q-12.6-20-4-22.4Q-6-26.6 2-26Q11.6-24 11-8Q9.4-14.6 3-15.4Q-4-13.4-10.8-7.6Z"
                    : style === "part"
                      ? "M-10.8-7.6Q-12.4-20-3-21Q10.6-21.6 11-8Q9.6-15.4-1-15.6Q-6-13.6-10.8-7.6Z"
                      : style === "wavy"
                        ? "M-11-7Q-13.4-21-2-22.6Q4-25 9-21Q13-17 11-8Q8-16 2-16.4Q-6-14.4-11-7Z"
                        : "M-10.8-7.6Q-12.2-20.4-1.4-20.8Q10.4-21.4 11-8Q9.2-14.4 3-15Q-4.4-13.2-10.8-7.6Z"
                }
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

          {beard && (
            <g className="character-beard" data-beard={beard} fill={hair}>
              {beard === "moustache" ? (
                <path d="M-5.6 2.6Q-2.6.4 0 1.8Q2.6.4 5.6 2.6Q6.8 3.2 7.2 1.6Q6.6 5 3.2 3.8Q1.4 3.2 0 3.3Q-1.4 3.2-3.2 3.8Q-6.6 5-7.2 1.6Q-6.8 3.2-5.6 2.6Z" />
              ) : (
                <path
                  opacity={beard === "short" ? ".55" : "1"}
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

          {occasion === "baraat" && (
            <g>
              {/* Safa with a jewelled kalgi and plume */}
              <path
                d="M-12.2-9.4Q-14-24.6 0-25.8Q14-24.6 12.2-9.4Q6-14.4 0-14Q-6-14.4-12.2-9.4Z"
                fill="#9a2f49"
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

        {style === "braid" && (
          <g fill={hair}>
            {[8, 14, 20, 26, 32, 38].map((by, i) => (
              <ellipse
                key={by}
                cx={-11.6 + (i % 2 ? 0.8 : -0.4)}
                cy={by}
                rx="3.6"
                ry="4"
              />
            ))}
            <path d="M-12 42.6l1.6 5-1.6 2.6-1.6-2.6Z" fill={GOLD} />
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
            {/* Brocade sherwani panels and the groom's stole */}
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
