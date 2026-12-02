"use client";
import { useEffect, useRef, type CSSProperties } from "react";

const position = (value: number) => Math.round(value * 100) / 100;

/** Foreground layers belong to the viewport, rather than the ceremony's stage. */
export function Atmosphere() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let visible = true;
    const update = () => {
      element.dataset.sleeping = String(!visible || document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div ref={root} className="invitation-atmosphere" aria-hidden="true">
      {/* Painted bougainvillea hangs into both upper corners; the right one is mirrored. */}
      <div className="canopy canopy-left">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, pre-compressed art */}
        <img src="/art/bougainvillea-branch.webp" alt="" draggable={false} />
      </div>
      <div className="canopy canopy-right">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative, pre-compressed art */}
        <img src="/art/bougainvillea-branch.webp" alt="" draggable={false} />
      </div>
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="ambient-petal"
          style={
            {
              left: `${(i * 37) % 100}%`,
              animationDelay: `${-i * 1.3}s`,
              animationDuration: `${9 + (i % 5)}s`,
              "--petal-drift": `${i % 2 ? 90 : -70}px`,
            } as CSSProperties
          }
        />
      ))}
      <div className="hanging-lights">
        <svg viewBox="0 0 1400 160" preserveAspectRatio="none">
          <path
            d="M0 0Q350 140 700 20Q1050 140 1400 0"
            fill="none"
            stroke="#99794e"
            strokeWidth="2"
          />
          {Array.from({ length: 19 }, (_, i) => (
            <g
              key={i}
              className="hanging-lamp"
              style={{ animationDelay: `${-i * 0.4}s` }}
            >
              <path
                d={`M${i * 77} ${position(20 + Math.sin((i / 18) * Math.PI * 2) ** 2 * 44)}v17`}
                stroke="#99794e"
              />
              <ellipse
                cx={i * 77}
                cy={position(44 + Math.sin((i / 18) * Math.PI * 2) ** 2 * 44)}
                rx="5"
                ry="8"
                fill="#fff0ba"
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
