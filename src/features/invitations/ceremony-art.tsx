"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Character, Courtyard } from "@/components/illustration";
import { ceremonyPartners } from "@/lib/appearance";
import { flowerFor, Painted } from "@/components/painted";
import {
  type CeremonyKind,
  type InvitationContent,
  type Language,
} from "@/lib/content";
import styles from "./ceremony.module.css";

const descriptions: Record<CeremonyKind, { en: string; gu: string }> = {
  haldi: {
    en: "Haldi: family tosses golden turmeric over the couple, surrounded by marigold garlands and brass bowls.",
    gu: "હલદી: ગલગોટાના ફૂલો વચ્ચે પરિવાર વર-વધૂ પર હલદી ઉડાડે છે.",
  },
  mehendi: {
    en: "Mehendi: an artist applies henna as floral patterns bloom across a decorated hand, beneath a flower swing.",
    gu: "મહેંદી: ફૂલોના હીંચકા નીચે કલાકાર હાથ પર મહેંદીની ભાત દોરે છે.",
  },
  sangeet: {
    en: "Sangeet: the couple and friends dance with raised arms, a beating dhol, and sweeping stage lights.",
    gu: "સંગીત: ઢોલના તાલે વર-વધૂ અને મિત્રો મંચ પર નૃત્ય કરે છે.",
  },
  wedding: {
    en: "Wedding: a dancing baraat accompanies the groom on a decorated horse, then the couple exchanges flower garlands under the mandap.",
    gu: "લગ્ન: ઘોડા પર વરરાજા અને નાચતા જાનૈયાઓનો વરઘોડો, પછી મંડપ નીચે વરમાળાની આપલે.",
  },
  celebration: {
    en: "The newlyweds stand hand in hand beneath the flower mandap, wearing wedding garlands beside the ceremonial lamps.",
    gu: "ફૂલો અને દીવાઓ વચ્ચે વર-વધૂ મહેમાનોનું સ્વાગત કરે છે.",
  },
  carnival: {
    en: "Carnival: colourful striped stalls, festive bunting and a Ferris wheel welcome a playful afternoon together.",
    gu: "કાર્નિવલ: રંગબેરંગી તંબુઓ, તોરણો અને ચકડોળ સાથે આનંદભરી ઉજવણી.",
  },
  "pool-party": {
    en: "Pool party: turquoise water, floating rings and parasols set the scene for a relaxed poolside celebration.",
    gu: "પૂલ પાર્ટી: વાદળી પાણી, રંગીન ટ્યુબ અને છત્રીઓ વચ્ચે આનંદભરી ઉજવણી.",
  },
  "grah-shanti": {
    en: "Grah Shanti: the couple gathers beside a sacred havan, kalash and lamps for family prayers and blessings.",
    gu: "ગ્રહ શાંતિ: હવન, કળશ અને દીવાઓ સાથે વર-વધૂ માટે મંગલ પ્રાર્થના અને આશીર્વાદ.",
  },
};

function Flower({
  x,
  y,
  color = "#edae35",
  size = 1,
}: {
  x: number;
  y: number;
  color?: string;
  size?: number;
}) {
  const sprite = flowerFor(color);
  return (
    <Painted
      sprite={sprite}
      x={x}
      y={y}
      size={(sprite === "jasmine" ? 22 : 19) * size}
      // Each bloom sits at its own angle, as threaded flowers do.
      rotate={sprite === "jasmine" ? 0 : Math.round((x * 37 + y * 13) % 360)}
    />
  );
}

function Stage({ kind }: { kind: CeremonyKind }) {
  const green = kind === "mehendi";
  const silk = kind === "haldi" ? "#e39a22" : green ? "#6f8657" : "#a3394f";
  const silkDeep = kind === "haldi" ? "#b8701a" : green ? "#4f6640" : "#6e1f35";
  const id = `stage-${kind}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#8a6430" />
          <stop offset=".35" stopColor="#f3d896" />
          <stop offset=".6" stopColor="#c99a4a" />
          <stop offset="1" stopColor="#6e4c22" />
        </linearGradient>
        <linearGradient id={`${id}-silk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={silk} />
          <stop offset="1" stopColor={silkDeep} />
        </linearGradient>
        <linearGradient id={`${id}-sheer`} x1="0" x2="1">
          <stop offset="0" stopColor={silk} stopOpacity=".95" />
          <stop offset=".5" stopColor={silk} stopOpacity=".55" />
          <stop offset="1" stopColor={silkDeep} stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`${id}-marble`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf3e8" />
          <stop offset="1" stopColor="#e2cdb5" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cy=".7">
          <stop offset="0" stopColor="#ffe2a6" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffe2a6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Warm light pooling under the canopy */}
      <ellipse cx="350" cy="330" rx="190" ry="120" fill={`url(#${id}-glow)`} />
      {/* Marble dais: two steps with brass edging */}
      <path d="M172 378H528L552 414H148Z" fill={`url(#${id}-marble)`} />
      <path d="M148 414H552V422H148Z" fill="#cdb393" />
      <path
        d="M172 378H528M160 396H540M148 414H552"
        stroke="#c99a4a"
        strokeWidth="1.6"
      />
      <g fill={silk} opacity=".85">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M${178 + i * 27} 401l4-4 4 4-4 4Z`} />
        ))}
      </g>
      {/* Brass pillars with banded capitals */}
      {[193, 507].map((x) => (
        <g key={x}>
          <rect
            x={x - 5.5}
            y="186"
            width="11"
            height="192"
            fill={`url(#${id}-brass)`}
          />
          {[200, 250, 300, 350].map((by) => (
            <rect
              key={by}
              x={x - 7.5}
              y={by}
              width="15"
              height="4"
              rx="2"
              fill={`url(#${id}-brass)`}
            />
          ))}
          <path d={`M${x - 11} 378h22l-3-9h-16Z`} fill={`url(#${id}-brass)`} />
          <path d={`M${x - 10} 186h20l-4 9h-12Z`} fill={`url(#${id}-brass)`} />
        </g>
      ))}
      {/* Silk canopy: a swagged roof with fold lines and a gold fringe */}
      <path
        d="M180 186Q262 118 350 150Q438 118 520 186L506 212Q428 170 350 196Q272 170 194 212Z"
        fill={`url(#${id}-silk)`}
      />
      <path
        d="M206 180Q270 140 330 156M370 156Q430 140 494 180M232 192Q290 160 340 172M360 172Q410 160 468 192"
        stroke="#fff3d6"
        strokeOpacity=".22"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M194 212Q272 170 350 196Q428 170 506 212"
        stroke="#e6c27a"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M196 215Q272 174 350 200Q428 174 504 215"
        stroke="#f1d290"
        strokeWidth="5"
        strokeDasharray="1 4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="350" cy="146" r="7" fill={`url(#${id}-brass)`} />
      <path d="M350 139V124" stroke="#c99a4a" strokeWidth="2" />
      <path d="M346 126l4-8 4 8Z" fill="#e6c27a" />
      <g className={styles.unfurl}>
        <g className={styles.drape}>
          {/* Sheer drapes gathered by brass tie-backs */}
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(700 0) scale(-1 1)" : undefined}
            >
              <path
                d="M196 198Q238 250 214 292Q204 330 214 372H178Q190 330 192 292Q196 250 186 198Z"
                fill={`url(#${id}-sheer)`}
              />
              <path
                d="M192 204Q222 252 204 292M188 214Q206 254 196 292M206 300Q198 336 204 370M196 300Q190 336 190 370"
                stroke="#fff3d6"
                strokeOpacity=".28"
                strokeWidth="1.2"
                fill="none"
              />
              <path d="M187 288h22l-2 8h-18Z" fill={`url(#${id}-brass)`} />
            </g>
          ))}
        </g>
      </g>
      {[0, 1, 2].map((strand) => (
        <g
          key={strand}
          className={styles.drop}
          style={{ animationDelay: `${0.25 + strand * 0.12}s` }}
        >
          <g
            className={styles.garland}
            style={{ animationDelay: `${strand * -0.7}s` }}
          >
            <path
              d={`M${200 + strand * 100} 206q50 50 100 0`}
              stroke="#4f6a3e"
              strokeWidth="1.6"
            />
            {Array.from({ length: 11 }, (_, i) => (
              <Flower
                key={i}
                x={202 + strand * 100 + i * 9.6}
                y={208 + Math.sin((i / 10) * Math.PI) * 24}
                color={
                  green
                    ? i % 2
                      ? "#fff0bc"
                      : "#eedbb3"
                    : i % 3 === 1
                      ? "#f2c05a"
                      : "#e8a326"
                }
                size={0.58}
              />
            ))}
            {/* A rose and a brass bell where each swag dips lowest */}
            <Flower
              x={250 + strand * 100}
              y={236}
              color="#b2455d"
              size={0.62}
            />
            <path
              d={`M${250 + strand * 100} 240v8`}
              stroke="#c99a4a"
              strokeWidth="1"
            />
            <path d={`M${246 + strand * 100} 254q4-9 8 0Z`} fill="#c99a4a" />
          </g>
        </g>
      ))}
      {[196, 504].map((x, i) => (
        <g
          key={x}
          className={styles.drop}
          style={{ animationDelay: `${0.15 + i * 0.08}s` }}
        >
          <path d={`M${x} 196V352`} stroke="#4f6a3e" strokeWidth="1.2" />
          {Array.from({ length: 13 }, (_, i) => (
            <Flower
              key={i}
              x={x}
              y={202 + i * 11.6}
              color={
                green
                  ? i % 2
                    ? "#fff0bc"
                    : "#eedbb3"
                  : i % 4 === 3
                    ? "#b2455d"
                    : i % 2
                      ? "#f2c05a"
                      : "#d98042"
              }
              size={0.62}
            />
          ))}
        </g>
      ))}
    </g>
  );
}

function Petals({ gold = false }: { gold?: boolean }) {
  return (
    <g aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${140 + ((i * 79) % 420)} ${100 + (i % 4) * 25})`}
        >
          <g
            className={styles.petal}
            style={{
              animationDelay: `${-i * 0.63}s`,
              animationDuration: `${5 + (i % 4)}s`,
            }}
          >
            <ellipse
              rx="4"
              ry="7"
              fill={gold ? "#f3bd38" : i % 2 ? "#ca7187" : "#fff0bc"}
              transform={`rotate(${i * 31})`}
            />
          </g>
        </g>
      ))}
    </g>
  );
}

function Dhol({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.dhol}>
        <path
          d="M-24-8Q0-18 24-8V17Q0 27-24 17Z"
          fill="#ae533a"
          stroke="#f6d59d"
          strokeWidth="2"
        />
        <ellipse cx="-24" cy="4" rx="7" ry="14" fill="#f9dfb0" />
        <ellipse cx="24" cy="4" rx="7" ry="14" fill="#f9dfb0" />
        <path
          d="M-21-8L0 22L21-8M-21 18L0-12L21 18"
          stroke="#f9dfb0"
          strokeWidth="2"
        />
      </g>
    </g>
  );
}

function Haldi({ content }: { content: InvitationContent }) {
  return (
    <g>
      <path d="M278 370V332H421V370" stroke="#ad7744" strokeWidth="12" />
      <Character
        x={316}
        y={276}
        appearance={content.characters[0]}
        outfit={content.outfits[0]}
        scale={0.9}
      />
      <Character
        x={390}
        y={276}
        appearance={content.characters[1]}
        outfit={content.outfits[1]}
        scale={0.9}
      />
      <Character x={228} y={286} appearance={2} outfit={13} motion="toss" />
      <g transform="translate(700 0) scale(-1 1)">
        <Character x={228} y={286} appearance={12} outfit={5} motion="toss" />
      </g>
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side ? "translate(700 0) scale(-1 1)" : undefined}
        >
          <g transform="translate(258 303)">
            <g className={styles.powder}>
              {[
                [-8, 2, 16],
                [12, -7, 23],
                [34, 1, 18],
                [20, 17, 16],
                [50, 10, 12],
              ].map(([x, y, r], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={r}
                  fill={i % 2 ? "#f8c83f" : "#e7a619"}
                  opacity=".65"
                />
              ))}
            </g>
            {Array.from({ length: 9 }, (_, i) => (
              <circle
                key={i}
                className={styles.turmeric}
                cx={i * 4}
                cy={(i % 3) * 5}
                r={2 + (i % 3)}
                fill="#edb329"
                style={{ animationDelay: `${i * 0.04}s` }}
              />
            ))}
          </g>
          <ellipse cx="255" cy="390" rx="29" ry="8" fill="#f7cd55" />
          <path d="M226 390Q230 416 255 416Q280 416 284 390" fill="#b68842" />
          <ellipse cx="255" cy="390" rx="21" ry="5" fill="#e9ad1f" />
        </g>
      ))}
      <Petals gold />
    </g>
  );
}

function Mehendi({ content }: { content: InvitationContent }) {
  const { waiting, arriving } = ceremonyPartners(content.genders);
  return (
    <g>
      <g className={styles.swing}>
        <path d="M260 195V349M405 195V349" stroke="#aa8955" strokeWidth="3" />
        <path d="M249 351H417" stroke="#537350" strokeWidth="12" />
        <Character
          x={316}
          y={264}
          scale={0.82}
          appearance={content.characters[waiting]}
          outfit={content.outfits[waiting]}
          motion="henna"
        />
        {[220, 252, 284, 316].map((y) => (
          <g key={y}>
            <Flower x={260} y={y} color="#d89198" size={0.7} />
            <Flower x={405} y={y} color="#eee0ac" size={0.7} />
          </g>
        ))}
      </g>
      <Character
        x={374}
        y={282}
        scale={0.8}
        appearance={10}
        outfit={11}
        motion="henna"
      />
      <path d="M348 315L332 312L330 327Z" fill="#637343" />
      <Character
        x={218}
        y={284}
        scale={0.85}
        appearance={content.characters[arriving]}
        outfit={content.outfits[arriving]}
      />
      <g transform="translate(493 303)">
        <circle r="68" fill="#fff2d8" stroke="#b49760" strokeWidth="2" />
        <path
          d="M-22 45L-27 20L-43-1Q-48-12-40-15Q-36-16-26-3L-28-39Q-27-49-21-45L-15-13L-14-48Q-10-56-5-47L-3-14L2-48Q7-56 11-46L10-12L17-36Q24-42 26-31L21 14L12 44Z"
          fill="#d7a37c"
          stroke="#ae7651"
          strokeWidth="1.5"
        />
        <g
          className={styles.hennaBloom}
          stroke="#804629"
          fill="none"
          strokeWidth="1.6"
        >
          <circle cx="-3" cy="7" r="15" />
          <circle cx="-3" cy="7" r="9" />
          <path d="M-3-4Q13 7-3 18Q-19 7-3-4M-18 28Q-3 19 13 28M-19 34Q-3 25 12 34M-21-18L-16-19M-14-26L-6-26M0-28L9-28M15-19L22-17" />
          {Array.from({ length: 8 }, (_, i) => (
            <circle
              key={i}
              cx={-3 + Math.cos((i * Math.PI) / 4) * 20}
              cy={7 + Math.sin((i * Math.PI) / 4) * 20}
              r="2"
            />
          ))}
        </g>
        <g className={styles.hennaCone}>
          <path d="M10 6L44-27L54-12Z" fill="#536c42" />
          <path d="M26-8L42-3M34-17L49-9" stroke="#e7cc90" strokeWidth="2" />
          <circle cx="10" cy="6" r="2" fill="#804629" />
        </g>
      </g>
      <Petals />
    </g>
  );
}

function DiscoStage() {
  return (
    <g data-disco-stage="true">
      <path d="M172 374V184Q350 126 528 184V374Z" fill="#282544" />
      <path
        d="M164 179Q350 110 536 179M177 179V375M523 179V375"
        fill="none"
        stroke="#ad99bc"
        strokeWidth="7"
      />
      <path
        d="M172 191Q350 133 528 191"
        fill="none"
        stroke="#ecd4a3"
        strokeWidth="2"
      />
      <path
        d="M166 374H534L558 413H142Z"
        fill="#37324f"
        stroke="#cbb0cd"
        strokeWidth="2"
      />
      {[0, 1, 2].map((row) => (
        <g
          key={row}
          className={styles.floorLight}
          style={{ animationDelay: `${-row}s` }}
        >
          {Array.from({ length: 8 }, (_, col) => (
            <path
              key={col}
              d={`M${170 + col * 44 - row * 6} ${379 + row * 10}h39l4 7h-44Z`}
              fill={["#b27ade", "#6ebbc8", "#e5adbb"][(col + row) % 3]}
            />
          ))}
        </g>
      ))}
      {[198, 246, 454, 502].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 183v10`} stroke="#eee1c0" strokeWidth="2" />
          <rect
            x={x - 9}
            y="191"
            width="18"
            height="12"
            rx="3"
            fill="#1c1b31"
          />
          <ellipse
            cx={x}
            cy="204"
            rx="8"
            ry="3"
            fill={["#e4b2fa", "#80d4e0", "#edc77a", "#f0a1c3"][i]}
          />
        </g>
      ))}
      {[174, 508].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="320"
            width="25"
            height="52"
            rx="3"
            fill="#201e31"
            stroke="#6c6386"
          />
          <circle
            cx={x + 12.5}
            cy="335"
            r="7"
            stroke="#ad99bc"
            fill="#383249"
          />
          <circle
            cx={x + 12.5}
            cy="356"
            r="9"
            stroke="#ad99bc"
            fill="#383249"
          />
        </g>
      ))}
      <path d="M350 149V186" stroke="#ded4e6" strokeWidth="2" />
      <g className={styles.mirrorBall}>
        <circle cx="350" cy="208" r="24" fill="#b9b7d6" stroke="#ede9ff" />
        {[-2, -1, 0, 1, 2].map((row) => (
          <g key={row}>
            {[-2, -1, 0, 1, 2]
              .filter((col) => row * row + col * col < 7)
              .map((col) => (
                <rect
                  className={col === 0 ? styles.mirrorTile : undefined}
                  key={col}
                  x={346 + col * 8}
                  y={204 + row * 8}
                  width="6"
                  height="6"
                  fill={(row + col) % 2 ? "#f8edff" : "#8a87ac"}
                  style={{ animationDelay: `${-(row + col + 5) * 0.4}s` }}
                />
              ))}
          </g>
        ))}
      </g>
      {Array.from({ length: 14 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${209 + ((i * 41) % 277)} ${229 + ((i * 29) % 110)})`}
        >
          <path
            className={i % 4 === 0 ? styles.discoGlimmer : undefined}
            style={{ animationDelay: `${-i * 0.45}s` }}
            d="M0-3V3M-3 0H3"
            stroke={i % 2 ? "#b7eaf1" : "#e5b5ef"}
            strokeWidth="1.5"
          />
        </g>
      ))}
    </g>
  );
}

function Sangeet({ content }: { content: InvitationContent }) {
  return (
    <g>
      <DiscoStage />
      <g className={styles.spotlight}>
        <path d="M198 204L240 398H465Z" fill="#ca94f3" opacity=".28" />
        <path d="M246 204L330 398H465Z" fill="#8dd9e5" opacity=".18" />
      </g>
      <g className={styles.spotlightRight}>
        <path d="M502 204L235 398H410Z" fill="#f4b9ce" opacity=".28" />
        <path d="M454 204L235 398H335Z" fill="#edd59a" opacity=".18" />
      </g>
      <g className={styles.dancer}>
        <Character
          x={309}
          y={273}
          appearance={content.characters[0]}
          outfit={content.outfits[0]}
          motion="dance"
          occasion="sangeet"
        />
      </g>
      <g className={styles.partner}>
        <Character
          x={390}
          y={275}
          appearance={content.characters[1]}
          outfit={content.outfits[1]}
          motion="dance"
          occasion="sangeet"
        />
      </g>
      <Character
        x={212}
        y={298}
        appearance={15}
        outfit={2}
        scale={0.85}
        motion="dance"
        occasion="sangeet"
      />
      <Character
        x={485}
        y={298}
        appearance={3}
        outfit={1}
        scale={0.85}
        motion="drum"
        occasion="sangeet"
      />
      <Dhol x={485} y={350} />
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={`translate(${239 + i * 74} ${226 + (i % 2) * 14})`}
        >
          <path
            className={styles.note}
            style={{ animationDelay: `${i * -0.6}s` }}
            d="M0 12V-9L15-14V7M0-5L15-10M0 12C-3 6-12 10-10 15C-8 20 1 18 0 12M15 7C12 1 3 5 5 10C7 15 16 13 15 7"
            fill="#e6bf72"
          />
        </g>
      ))}
      <Petals />
    </g>
  );
}

/*
 * The wedding plays once as a short film each time the chapter opens:
 * the baraat trots in and slows to a stop (0.2–4.2 s), a warm bloom of light
 * carries the cut to the mandap (5.5 s), each partner lifts a varmala with a
 * small anticipation before it lands and settles (6 s and 7.7 s), then petals
 * burst and the couple leans in (9.6 s). Every element's resting style is its
 * final pose, so reduced motion and paused previews show the finished moment.
 */
function Wedding({ content }: { content: InvitationContent }) {
  const { arriving, waiting } = ceremonyPartners(content.genders);
  return (
    <g>
      <g className={styles.baraat}>
        <g
          className={styles.waitingPartner}
          data-wedding-role="waiting"
          data-partner={waiting}
        >
          <Character
            x={477}
            y={274}
            appearance={content.characters[waiting]}
            outfit={content.outfits[waiting]}
          />
          <path
            d="M459 314q-5 38 18 42q23-4 18-42"
            stroke="#68824d"
            strokeWidth="4"
          />
          {Array.from({ length: 9 }, (_, i) => (
            <Flower
              key={i}
              x={459 + i * 4.5}
              y={316 + Math.sin((i / 8) * Math.PI) * 38}
              color={i % 2 ? "#f4dcb0" : "#b2455d"}
              size={0.55}
            />
          ))}
        </g>
        <g className={styles.procession}>
          <g className={styles.stepBounce}>
            <Character
              x={208}
              y={283}
              appearance={18}
              outfit={2}
              motion="dance"
            />
          </g>
          <g className={styles.stepBounce} style={{ animationDelay: "-.3s" }}>
            <Character
              x={151}
              y={302}
              appearance={3}
              outfit={1}
              scale={0.8}
              motion="drum"
            />
            <Dhol x={151} y={345} />
          </g>
          <g transform="translate(350 329)">
            <g className={styles.horse}>
              {/* Far legs sit behind the body in a deeper tone, so the trot reads as four legs. */}
              <g
                className={styles.legB}
                style={{ transformOrigin: "-48px 16px" }}
              >
                <path
                  d="M-56 14L-51 61H-41L-32 19"
                  fill="#cdb393"
                  stroke="#ac886b"
                  strokeWidth="2"
                />
              </g>
              <g
                className={styles.legA}
                style={{ transformOrigin: "30px 12px" }}
              >
                <path
                  d="M23 15L33 61H44L40 9"
                  fill="#cdb393"
                  stroke="#ac886b"
                  strokeWidth="2"
                />
              </g>
              <path d="M-63-17Q-92-9-91 29Q-79 9-64 4" fill="#735545" />
              <path
                d="M-65-13Q-31-31 16-12L30-56L49-67L67-44L63-27L42-27L37 12Q-15 38-65 15Z"
                fill="#fff0d5"
                stroke="#bf9c7f"
                strokeWidth="2"
              />
              <g
                className={styles.legA}
                style={{ transformOrigin: "-52px 16px" }}
              >
                <path
                  d="M-64 14L-59 61H-49L-40 19"
                  fill="#e0cbae"
                  stroke="#ac886b"
                  strokeWidth="2"
                />
              </g>
              <g
                className={styles.legB}
                style={{ transformOrigin: "24px 13px" }}
              >
                <path
                  d="M15 17L25 61H36L32 9"
                  fill="#e0cbae"
                  stroke="#ac886b"
                  strokeWidth="2"
                />
              </g>
              <path
                d="M34-55L36-78L45-65M49-65L54-78L59-54"
                fill="#fff0d5"
                stroke="#bf9c7f"
                strokeWidth="2"
              />
              <path
                d="M-49-13Q-26-25 6-11L3 25Q-24 34-49 22Z"
                fill="#a03e53"
                stroke="#dfb769"
                strokeWidth="3"
              />
              <path
                d="M30-51L60-35M37-26L4-2"
                stroke="#a03e53"
                strokeWidth="3"
              />
              <circle cx="51" cy="-47" r="2.5" fill="#47372d" />
              <Flower x={37} y={-59} color="#dc9b37" />
            </g>
            <g
              className={styles.rider}
              data-wedding-role="arriving"
              data-partner={arriving}
            >
              <Character
                x={-20}
                y={-74}
                scale={0.75}
                appearance={content.characters[arriving]}
                outfit={content.outfits[arriving]}
                motion="ride"
                occasion="baraat"
              />
            </g>
          </g>
          <g className={styles.umbrella}>
            <path d="M425 237V374" stroke="#a8814d" strokeWidth="4" />
            <path
              d="M375 239Q425 171 475 239Z"
              fill="#a03e53"
              stroke="#efcf8f"
              strokeWidth="3"
            />
            {[384, 404, 425, 446, 466].map((x) => (
              <path
                key={x}
                d={`M${x} 240v13`}
                stroke="#efcf8f"
                strokeWidth="3"
              />
            ))}
          </g>
        </g>
      </g>
      <g className={styles.varmala}>
        <g className={styles.varmalaCamera}>
          <circle
            className={styles.halo}
            cx="350"
            cy="300"
            r="130"
            fill="url(#wedding-halo)"
          />
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(700 0) scale(-1 1)" : undefined}
              style={
                {
                  "--garland-delay": side ? "1.7s" : "0s",
                } as CSSProperties
              }
            >
              <g className={styles.leanIn}>
                <Character
                  x={308}
                  y={274}
                  appearance={content.characters[side]}
                  outfit={content.outfits[side]}
                  motion="garland"
                />
                <g className={styles.garlandX}>
                  <g className={styles.garlandY}>
                    <path
                      d="M326 294Q322 348 350 348Q377 348 374 294"
                      stroke="#68824d"
                      strokeWidth="4"
                    />
                    {Array.from({ length: 11 }, (_, i) => (
                      <Flower
                        key={i}
                        x={350 - Math.cos((i / 10) * Math.PI) * 24}
                        y={296 + Math.sin((i / 10) * Math.PI) * 47}
                        color={i % 3 ? "#f4dcb0" : "#b2455d"}
                        size={0.52}
                      />
                    ))}
                  </g>
                </g>
              </g>
            </g>
          ))}
          <g className={styles.flame}>
            <circle cx="350" cy="376" r="16" fill="url(#diya-glow)" />
          </g>
          <Painted sprite="diya" x={350} y={393} size={34} />
          <defs>
            <radialGradient id="diya-glow">
              <stop offset="0" stopColor="#ffe6a3" stopOpacity=".9" />
              <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
            </radialGradient>
          </defs>
        </g>
        <PetalShower />
      </g>
      <Petals />
      <rect
        className={styles.bloom}
        width="700"
        height="480"
        fill="url(#wedding-bloom)"
      />
      <defs>
        <radialGradient id="wedding-bloom" cx="0.5" cy="0.58" r="0.62">
          <stop offset="0" stopColor="#fff7e2" />
          <stop offset="0.55" stopColor="#ffe9c0" stopOpacity="0.92" />
          <stop offset="1" stopColor="#f6d6a8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wedding-halo">
          <stop offset="0" stopColor="#ffe7b0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffe7b0" stopOpacity="0" />
        </radialGradient>
      </defs>
    </g>
  );
}

function PetalShower() {
  return (
    <g aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const x = 230 + ((i * 53) % 240);
        const drift = ((i * 37) % 70) - 35;
        return (
          <g key={i} transform={`translate(${x} ${168 + (i % 5) * 9})`}>
            <g
              className={styles.showerPetal}
              style={
                {
                  "--drift": `${drift}px`,
                  "--fall": `${200 + (i % 4) * 22}px`,
                  "--spin": `${(i % 2 ? 1 : -1) * (180 + i * 17)}deg`,
                  animationDelay: `${9.55 + (i % 6) * 0.06}s`,
                } as CSSProperties
              }
            >
              <ellipse
                rx="3.6"
                ry="6.4"
                fill={
                  i % 3 === 0 ? "#f3bd38" : i % 3 === 1 ? "#c95f78" : "#fff0bc"
                }
                transform={`rotate(${i * 29})`}
              />
            </g>
          </g>
        );
      })}
    </g>
  );
}

function AdditionalCelebration({
  kind,
  content,
}: {
  kind: "carnival" | "pool-party" | "grah-shanti";
  content: InvitationContent;
}) {
  return (
    <g data-celebration-art={kind}>
      {kind === "carnival" ? (
        <g>
          <path d="M155 179Q350 234 545 179" stroke="#aa7850" strokeWidth="3" />
          {[180, 222, 264, 306, 348, 390, 432, 474, 516].map((x, i) => (
            <path
              key={x}
              d={`M${x} ${185 + Math.sin((i / 8) * Math.PI) * 25}l12 24 14-19Z`}
              fill={i % 2 ? "#e8ad48" : "#a74e67"}
            />
          ))}
          <g stroke="#bb8c57" strokeWidth="3">
            <path d="m430 337 42-144 42 144M416 338h112" />
            <circle cx="472" cy="236" r="67" fill="#fff2d9" fillOpacity=".65" />
            <g className={styles.wheel}>
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <g key={angle} transform={`rotate(${angle} 472 236)`}>
                  <path d="M472 236v-67" />
                  <circle
                    cx="472"
                    cy="169"
                    r="12"
                    fill={angle % 120 ? "#a8546d" : "#eab559"}
                  />
                </g>
              ))}
            </g>
            <circle cx="472" cy="236" r="8" fill="#eab559" />
          </g>
          <path
            d="M166 294h115v102H166Z"
            fill="#f4d7a6"
            stroke="#aa7850"
            strokeWidth="3"
          />
          <path d="M151 295h145l-30-66h-86Z" fill="#a94f66" />
          <path d="m185 229-16 66h25l7-66Zm35 0v66h25l-8-66Z" fill="#fff0ce" />
          <path d="M177 340h93v40h-93Z" fill="#a65b66" />
          {[193, 221, 249].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="324"
              r="9"
              fill="#e7b34f"
              stroke="#fff1cf"
              strokeWidth="3"
            />
          ))}
          <Character
            x={330}
            y={291}
            appearance={content.characters[0]}
            outfit={content.outfits[0]}
            motion="dance"
          />
          <Character
            x={399}
            y={291}
            appearance={content.characters[1]}
            outfit={content.outfits[1]}
            motion="dance"
          />
        </g>
      ) : kind === "pool-party" ? (
        <g>
          <ellipse
            cx="350"
            cy="376"
            rx="195"
            ry="65"
            fill="#f8e7c9"
            stroke="#b7a57d"
            strokeWidth="3"
          />
          <ellipse cx="350" cy="376" rx="177" ry="51" fill="#6cbcc2" />
          <g
            className={styles.ripples}
            stroke="#d2f2e8"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M200 374q25-12 50 0t50 0M342 405q24-10 48 0t48 0M418 356q24-10 48 0" />
          </g>
          <g className={styles.floatRing}>
            <ellipse cx="286" cy="382" rx="32" ry="16" fill="#d6778f" />
            <ellipse cx="286" cy="382" rx="19" ry="8" fill="#70bec5" />
            <path
              d="m261 372 11 6m29 9 12 6"
              stroke="#ffe6ca"
              strokeWidth="8"
            />
          </g>
          {[207, 493].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 223v113`} stroke="#997952" strokeWidth="5" />
              <path
                d={`M${x - 60} 228q60-92 120 0Z`}
                fill={i ? "#cc7889" : "#e8b255"}
                stroke="#f8e7c9"
                strokeWidth="2"
              />
              <path d={`M${x - 20} 228q20-92 40 0Z`} fill="#fff0ce" />
            </g>
          ))}
          <Character
            x={315}
            y={237}
            scale={0.85}
            appearance={content.characters[0]}
            outfit={content.outfits[0]}
          />
          <Character
            x={385}
            y={237}
            scale={0.85}
            appearance={content.characters[1]}
            outfit={content.outfits[1]}
          />
          <path
            d="M464 375v-31q0-14 12-14t12 14v34M466 354h21m-21 13h21"
            stroke="#fff4db"
            strokeWidth="4"
          />
        </g>
      ) : (
        <g>
          <Character
            x={295}
            y={278}
            appearance={content.characters[0]}
            outfit={content.outfits[0]}
          />
          <Character
            x={405}
            y={278}
            appearance={content.characters[1]}
            outfit={content.outfits[1]}
          />
          <path
            d="M315 378h70l-10 31h-50ZM308 378h84M325 389h50M332 401h36"
            fill="#b66a46"
            stroke="#ecc084"
            strokeWidth="3"
          />
          <g className={styles.flame}>
            <path
              d="M350 376q-34-14-8-54-4 26 12 25 9-12 5-23 32 35-9 52Z"
              fill="#edaa3b"
            />
            <path d="M350 375q-16-8 0-28 15 21 0 28Z" fill="#fff1b1" />
          </g>
          {[230, 470].map((x) => (
            <g key={x}>
              <path
                d={`M${x - 14} 364q-11 29 14 31 25-2 14-31Z`}
                fill="#c18c45"
              />
              <path
                d={`M${x - 17} 364h34M${x - 12} 380h24`}
                stroke="#ffe0a0"
                strokeWidth="3"
              />
              <path
                d={`M${x} 365q-30-18-23-26 19 0 23 26Zm0 0q30-18 23-26-19 0-23 26Z`}
                fill="#617b49"
              />
              <ellipse cx={x} cy="350" rx="9" ry="15" fill="#946546" />
            </g>
          ))}
          {[269, 431].map((x) => (
            <g key={x}>
              <path d={`M${x - 12} 401h24q-12 18-24 0Z`} fill="#c18c45" />
              <path
                className={styles.flame}
                d={`M${x} 401q-10-9 0-23 10 14 0 23Z`}
                fill="#f2b33e"
              />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}

export function CeremonyArt({
  content,
  kind,
  language = "en",
  paused = false,
  immersive = false,
}: {
  content: InvitationContent;
  kind: CeremonyKind;
  language?: Language;
  paused?: boolean;
  immersive?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = true;
    const update = () => {
      element.dataset.offscreen = String(!visible || document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div
      ref={root}
      className={styles.art}
      data-ceremony={kind}
      data-paused={paused}
      data-immersive={immersive}
      style={
        {
          "--ceremony-ease": "cubic-bezier(0.77, 0, 0.175, 1)",
        } as CSSProperties
      }
    >
      <Courtyard
        theme={content.theme}
        label={descriptions[kind][language]}
        immersive={immersive}
        className={styles.backdrop}
      >
        {false}
      </Courtyard>
      <svg
        className={`${styles.performers} animated-courtyard`}
        viewBox="0 0 700 480"
        preserveAspectRatio={immersive ? "xMidYMax slice" : "xMidYMid meet"}
        fill="none"
        aria-hidden="true"
      >
        <g className="ceremony-cast">
          <g className={styles.camera}>
            {!["sangeet", "carnival", "pool-party"].includes(kind) && (
              <Stage kind={kind} />
            )}
            <g className={kind === "wedding" ? undefined : styles.castIn}>
              {kind === "haldi" ? (
                <Haldi content={content} />
              ) : kind === "mehendi" ? (
                <Mehendi content={content} />
              ) : kind === "sangeet" ? (
                <Sangeet content={content} />
              ) : kind === "wedding" ? (
                <Wedding content={content} />
              ) : kind === "carnival" ||
                kind === "pool-party" ||
                kind === "grah-shanti" ? (
                <AdditionalCelebration kind={kind} content={content} />
              ) : (
                <g>
                  <path
                    d="M258 402Q350 421 442 402"
                    stroke="#b88a4f"
                    strokeWidth="4"
                  />
                  <path
                    d="M277 426Q350 449 423 426"
                    stroke="#e7bd78"
                    strokeWidth="2"
                  />
                  {[284, 416].map((x) => (
                    <Painted key={x} sprite="diya" x={x} y={390} size={36} />
                  ))}
                  <Character
                    x={322}
                    y={278}
                    appearance={content.characters[0]}
                    outfit={content.outfits[0]}
                  />
                  <Character
                    x={378}
                    y={278}
                    appearance={content.characters[1]}
                    outfit={content.outfits[1]}
                  />
                  {/* Flower malas and joined hands carry the wedding into the final portrait. */}
                  {[322, 378].map((x) => (
                    <g key={x}>
                      <path
                        d={`M${x - 13} 296q-8 35 13 43q21-8 13-43`}
                        fill="none"
                        stroke="#5f7848"
                        strokeWidth="4"
                      />
                      {Array.from({ length: 9 }, (_, i) => (
                        <Flower
                          key={i}
                          x={x - 12 + i * 3}
                          y={302 + Math.sin((i / 8) * Math.PI) * 32}
                          color={i % 2 ? "#f5e1b8" : "#bb4860"}
                          size={0.55}
                        />
                      ))}
                    </g>
                  ))}
                  <path
                    d="M346 330q4 7 8 0"
                    fill="none"
                    stroke="#ad7456"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <Petals />
                </g>
              )}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
