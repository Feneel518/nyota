import type { InvitationContent } from "@/lib/content";
import type { ReactNode } from "react";
import { Character } from "./character";
import { SetDressing } from "./painted";
export { Character };
import { architectureNames, ThemeArchitecture } from "./theme-architecture";
const palettes = {
  royal: {
    sky: "#ead6cd",
    wall: "#c78f85",
    shadow: "#a96964",
    roof: "#722d42",
    trim: "#e7c39a",
    leaf: "#475c49",
    flower: "#d99491",
    floor: "#dbc2a5",
    ink: "#57283a",
  },
  marigold: {
    sky: "#f7e5b9",
    wall: "#e5b97b",
    shadow: "#c88850",
    roof: "#a04c32",
    trim: "#ffdc8a",
    leaf: "#5b693d",
    flower: "#e6a225",
    floor: "#edcf9b",
    ink: "#793d2b",
  },
  garden: {
    sky: "#eff0dc",
    wall: "#dadac0",
    shadow: "#aeb99e",
    roof: "#466957",
    trim: "#e8dfbf",
    leaf: "#44694f",
    flower: "#d49b9d",
    floor: "#e0ddc9",
    ink: "#355244",
  },
  rose: {
    sky: "#f5e0e4",
    wall: "#dcb0b9",
    shadow: "#b77f92",
    roof: "#843f59",
    trim: "#f2d4ba",
    leaf: "#61765c",
    flower: "#cf7393",
    floor: "#ebd3cb",
    ink: "#69354c",
  },
  midnight: {
    sky: "#273752",
    wall: "#647594",
    shadow: "#455674",
    roof: "#263653",
    trim: "#e0c68d",
    leaf: "#506b6b",
    flower: "#c4aecf",
    floor: "#9c9caa",
    ink: "#202c48",
  },
  lotus: {
    sky: "#dceeee",
    wall: "#a7ced0",
    shadow: "#73a5ad",
    roof: "#326c79",
    trim: "#efe0b9",
    leaf: "#427a68",
    flower: "#e0a1b7",
    floor: "#c8ded6",
    ink: "#245d67",
  },
};
/*
 * Painted courtyard plates (AI-generated, then compressed to WebP). Themes
 * without one fall back to the vector courtyard below.
 */
const themePlates: Partial<Record<InvitationContent["theme"], string>> = {
  royal: "/art/royal-courtyard.webp",
};
export function Courtyard({
  theme = "royal",
  scene = 0,
  characters = [0, 1],
  outfits = [20, 22],
  className = "",
  children,
  label,
  immersive = false,
}: {
  theme?: InvitationContent["theme"];
  scene?: number;
  characters?: [number, number];
  outfits?: [number, number];
  className?: string;
  children?: ReactNode;
  label?: string;
  immersive?: boolean;
}) {
  const p = palettes[theme];
  const plate = themePlates[theme];
  return (
    <svg
      className={`animated-courtyard ${className}`}
      viewBox="0 0 700 480"
      preserveAspectRatio={immersive ? "xMidYMax slice" : "xMidYMid meet"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        label ??
        `An illustrated couple at ${architectureNames[theme]}, with flowering trees`
      }
    >
      <rect width="700" height="480" fill={p.sky} />
      {plate ? (
        <g data-plate={theme}>
          <image
            href={plate}
            x="-80"
            y="0"
            width="860"
            height="480"
            preserveAspectRatio="xMidYMax slice"
          />
          {/* Warm haze settles the painted courtyard behind the illustrated cast. */}
          <rect width="700" height="480" fill="url(#plate-haze)" />
          <SetDressing />
          <defs>
            <linearGradient id="plate-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fbe9dc" stopOpacity=".12" />
              <stop offset=".55" stopColor="#fbe9dc" stopOpacity=".06" />
              <stop offset="1" stopColor="#4a1728" stopOpacity=".18" />
            </linearGradient>
          </defs>
        </g>
      ) : (
        <>
          <circle cx="350" cy="99" r="51" fill="#fff4d6" opacity=".7" />
          {theme === "midnight" && (
            <g fill={p.trim}>
              {[
                [78, 50],
                [168, 79],
                [252, 35],
                [463, 47],
                [559, 74],
                [629, 39],
              ].map(([x, y]) => (
                <path
                  key={x}
                  d={`M${x} ${y - 4}l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z`}
                />
              ))}
            </g>
          )}
          <path
            d="M0 275Q90 230 180 265Q250 215 350 256Q450 220 540 265Q620 233 700 275V480H0Z"
            fill={p.shadow}
            opacity=".2"
          />
          <path d="M0 361H700V480H0Z" fill={p.floor} />
          <path d="M270 480L327 345H375L437 480" fill={p.trim} opacity=".6" />
          <path
            d="M0 405H700M0 444H700M90 480L170 360M610 480L530 360"
            stroke={p.shadow}
            opacity=".25"
          />
          {theme === "royal" ? (
            <g data-architecture="royal">
              <path d="M113 362V169H242V132H458V169H587V362" fill={p.wall} />
              <path
                d="M103 166H253V180H103ZM447 166H597V180H447ZM229 128H471V140H229Z"
                fill={p.roof}
              />
              <path
                d="M250 127Q261 111 281 114Q303 66 350 53Q398 66 419 114Q438 111 450 127Z"
                fill={p.roof}
              />
              <path
                d="M270 120Q311 117 350 70Q390 117 429 120M350 53V39M341 44H359"
                stroke={p.trim}
                strokeWidth="2"
              />
              <path
                d="M144 165V128Q178 85 211 128V165M489 165V128Q522 85 556 128V165"
                fill={p.roof}
              />
              <path
                d="M140 128H215M485 128H560"
                stroke={p.trim}
                strokeWidth="3"
              />
              <path
                d="M253 355V242Q253 179 350 149Q447 179 447 242V355"
                fill={p.shadow}
              />
              <path
                d="M279 359V242Q279 200 350 172Q421 200 421 242V359Z"
                fill={p.ink}
              />
              <path
                d="M268 359V242Q268 190 350 161Q432 190 432 242V359"
                stroke={p.trim}
                strokeWidth="3"
              />
              <path
                d="M298 358V246Q298 216 350 194Q402 216 402 246V358"
                fill={p.sky}
                opacity=".35"
              />
              {[155, 207, 493, 545].map((x, i) => (
                <g key={x}>
                  <path
                    d={`M${x - 15} 268V218Q${x} 190 ${x + 15} 218V268Z`}
                    fill={p.ink}
                  />
                  <path
                    d={`M${x - 11} 265V218Q${x} 198 ${x + 11} 218V265`}
                    stroke={p.trim}
                    opacity=".8"
                  />
                  <path
                    d={`M${x - 15} 310V290Q${x} 270 ${x + 15} 290V310Z`}
                    fill={p.shadow}
                  />
                  {i % 2 === 0 && (
                    <path
                      d={`M${x} 218V263M${x - 10} 238H${x + 10}`}
                      stroke={p.trim}
                    />
                  )}
                </g>
              ))}
            </g>
          ) : (
            <ThemeArchitecture theme={theme} palette={p} />
          )}
          <path d="M102 344H599V360H102Z" fill={p.shadow} />
          <path d="M99 358H603V367H99Z" fill={p.trim} />
          <path d="M254 367H447L468 393H232Z" fill={p.wall} />
          <path
            d="M243 379H458M231 393H469"
            stroke={p.shadow}
            strokeWidth="2"
          />
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(700 0) scale(-1 1)" : undefined}
            >
              <g className="courtyard-foliage">
                <path
                  d="M45 390Q90 267 58 151M62 275L15 218M69 252L121 204M54 195L29 157"
                  stroke={p.ink}
                  strokeWidth="5"
                />
                {[
                  [18, 186, -30],
                  [42, 163, 20],
                  [81, 187, 50],
                  [103, 213, 55],
                  [31, 231, -40],
                  [80, 255, 30],
                  [18, 271, -20],
                  [67, 126, 10],
                  [113, 174, 20],
                  [27, 130, -10],
                ].map(([x, y, r], i) => (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                    <ellipse
                      rx="26"
                      ry="12"
                      fill={p.leaf}
                      opacity={i % 2 ? ".85" : "1"}
                    />
                    <path d="M-21 0H21" stroke={p.trim} opacity=".5" />
                  </g>
                ))}
                {[
                  [36, 193],
                  [81, 156],
                  [22, 265],
                  [100, 238],
                  [43, 116],
                ].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <circle cx="-5" r="8" fill={p.flower} />
                    <circle cx="5" r="8" fill={p.flower} />
                    <circle cy="-5" r="8" fill={p.flower} />
                    <circle cy="5" r="8" fill={p.flower} />
                    <circle r="3" fill={p.trim} />
                  </g>
                ))}
              </g>
              <path d="M27 384H69L60 419H36Z" fill={p.roof} />
              <path d="M24 382H72V390H24Z" fill={p.trim} />
              <path d="M135 362H176L170 387H141Z" fill={p.roof} />
              <path
                d="M154 361V321M154 345Q130 337 133 319Q155 323 154 345M154 343Q178 333 175 319Q152 320 154 343"
                fill={p.leaf}
                stroke={p.leaf}
              />
            </g>
          ))}
          {theme === "marigold" && (
            <g>
              {[0, 1, 2].map((j) => (
                <g key={j}>
                  <path
                    d={`M${120 + j * 150} 175Q${195 + j * 150} 263 ${270 + j * 150} 175`}
                    stroke={p.leaf}
                    strokeWidth="3"
                  />
                  {Array.from({ length: 9 }, (_, i) => (
                    <circle
                      key={i}
                      cx={125 + j * 150 + i * 17}
                      cy={184 + Math.sin((i / 8) * Math.PI) * 40}
                      r="6"
                      fill={p.flower}
                    />
                  ))}
                </g>
              ))}
            </g>
          )}
          {(theme === "garden" || theme === "rose") && (
            <path
              d="M225 358V200Q225 137 350 133Q475 137 475 200V358M236 223Q222 185 250 170Q248 194 236 223M463 223Q480 188 450 170Q450 195 463 223"
              stroke={p.leaf}
              strokeWidth="8"
            />
          )}
          {theme === "rose" && (
            <g>
              {[
                [-95, 195],
                [-67, 153],
                [-32, 138],
                [32, 138],
                [67, 153],
                [95, 195],
              ].map(([x, y]) => (
                <g key={x} transform={`translate(${350 + x} ${y})`}>
                  <circle r="10" fill={p.flower} />
                  <circle r="5" fill={p.trim} />
                  <circle r="2" fill={p.roof} />
                </g>
              ))}
            </g>
          )}
          {theme === "lotus" && (
            <g>
              <ellipse
                cx="350"
                cy="450"
                rx="125"
                ry="19"
                fill={p.shadow}
                opacity=".6"
              />
              {[270, 350, 430].map((x) => (
                <g key={x} transform={`translate(${x} 447)`}>
                  <ellipse cy="5" rx="22" ry="5" fill={p.leaf} />
                  <path
                    d="M0 3Q-27-2-16-17Q-4-15 0 3Q27-2 16-17Q4-15 0 3M0 3Q-14-13 0-25Q14-13 0 3"
                    fill={p.flower}
                    stroke={p.trim}
                  />
                </g>
              ))}
            </g>
          )}
        </>
      )}
      {scene === 2 && (
        <>
          <path
            d="M185 433Q270 414 340 446Q420 478 524 409"
            stroke={p.roof}
            strokeWidth="2"
            strokeDasharray="4 9"
          />
          <path d="M507 411L524 409L520 426" stroke={p.roof} strokeWidth="2" />
        </>
      )}
      {children ?? (
        <>
          <Character
            x={scene === 2 ? 305 : 326}
            y={scene === 1 ? 281 : 298}
            appearance={characters[0]}
            outfit={outfits[0]}
            scale={scene === 1 ? 1.32 : 1}
          />
          <Character
            x={scene === 2 ? 370 : 379}
            y={scene === 1 ? 281 : 298}
            appearance={characters[1]}
            outfit={outfits[1]}
            scale={scene === 1 ? 1.32 : 1}
          />
        </>
      )}
      {!plate && (
        <>
          <path
            d="M143 445Q173 423 192 442Q171 453 143 445M526 457Q550 431 571 445Q552 459 526 457"
            fill={p.leaf}
            opacity=".7"
          />
          <path
            d="M0 465Q90 439 182 469M521 475Q606 445 700 469"
            stroke={p.leaf}
            strokeWidth="1.5"
            opacity=".7"
          />
        </>
      )}
      {scene === 4 &&
        [110, 196, 270, 448, 516, 590].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${70 + (i % 3) * 35}v10m-5-5h10`}
            stroke={p.roof}
            opacity=".5"
          />
        ))}
    </svg>
  );
}
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 12H44M96 12H140M60 12L70 2L80 12L70 22ZM49 12L54 7L59 12L54 17ZM81 12L86 7L91 12L86 17Z"
        stroke="currentColor"
      />
      <circle cx="70" cy="12" r="3" fill="currentColor" />
    </svg>
  );
}
