"use client";

import { type CSSProperties, useId, useState } from "react";
import { Flame, FlameDefs } from "./flame";

const COUNT = 5;

/**
 * Every candle has burned down differently. `top` is where the wax begins in a
 * 160-unit-tall drawing; drips are [x, half-width, length].
 */
const CANDLES = [
  { top: 50, drips: [[25, 1.7, 26], [37.5, 1.4, 15]], sway: 3.7, flicker: 1.31, delay: -0.4 },
  { top: 43, drips: [[39, 1.8, 34], [28, 1.3, 12]], sway: 4.3, flicker: 1.73, delay: -2.1 },
  { top: 55, drips: [[24.4, 1.5, 17], [33, 1.6, 28]], sway: 3.2, flicker: 1.12, delay: -1.3 },
  { top: 46, drips: [[26, 1.9, 40], [39.4, 1.4, 20]], sway: 4.8, flicker: 1.57, delay: -3.2 },
  { top: 52, drips: [[36, 1.7, 22], [24.8, 1.3, 32]], sway: 3.9, flicker: 1.43, delay: -0.9 },
] as const;

type Light = "full" | "low" | "out";

function lightFor(index: number, value: number): Light {
  if (value >= index + 1) return "full";
  return value >= index + 0.5 ? "low" : "out";
}

function CandleDefs({ id }: { id: string }) {
  return (
    <defs>
      <FlameDefs id={id} />
      <linearGradient id={`${id}-wax`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe6a8" />
        <stop offset="0.1" stopColor="#fbd48c" />
        <stop offset="0.32" stopColor="#ecd6ac" />
        <stop offset="1" stopColor="#b79a70" />
      </linearGradient>
      <linearGradient id={`${id}-cold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4d443c" />
        <stop offset="1" stopColor="#2b241f" />
      </linearGradient>
      <linearGradient id={`${id}-round`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a1608" stopOpacity="0.6" />
        <stop offset="0.26" stopColor="#2a1608" stopOpacity="0.06" />
        <stop offset="0.4" stopColor="#fffbe9" stopOpacity="0.4" />
        <stop offset="0.6" stopColor="#2a1608" stopOpacity="0.04" />
        <stop offset="1" stopColor="#2a1608" stopOpacity="0.68" />
      </linearGradient>
      <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4c3516" />
        <stop offset="0.22" stopColor="#c9a25d" />
        <stop offset="0.36" stopColor="#fbe7b0" />
        <stop offset="0.52" stopColor="#b98d45" />
        <stop offset="0.8" stopColor="#6f4f22" />
        <stop offset="1" stopColor="#38260f" />
      </linearGradient>
      <filter id={`${id}-haze`} x="-200%" y="-20%" width="500%" height="140%">
        <feGaussianBlur stdDeviation="0.9" />
      </filter>
    </defs>
  );
}

function Candle({ id, index, light, withDefs }: { id: string; index: number; light: Light; withDefs: boolean }) {
  const { top, drips } = CANDLES[index];
  const lit = light !== "out";
  const wax = `url(#${id}-${lit ? "wax" : "cold"})`;
  const pillar = `M23.4 ${top + 1.5}c1.4-3 3.6-2.6 5.2-1.2 2.2 1.9 4.8 1.6 6.6 .1 1.8-1.5 4.2-1.5 5.4 1.1L42.8 134Q32 138.6 21.2 134Z`;

  return (
    <svg viewBox="0 0 64 162" aria-hidden="true" focusable="false">
      {withDefs && <CandleDefs id={id} />}

      {/* Brass holder: foot, stem, cup, and the bobèche that catches the wax. */}
      <g fill={`url(#${id}-brass)`} opacity={lit ? 1 : 0.62}>
        <ellipse cx="32" cy="157" rx="14.5" ry="3.8" />
        <path d="M27.6 141h8.8c-.6 5-1.4 6.4.2 9.2 1 1.8 4 3.6 7.4 6H20c3.4-2.4 6.4-4.2 7.4-6 1.6-2.8.8-4.2.2-9.2Z" />
        <path d="M11 133.5c0 4.6 9.4 8.7 21 8.7s21-4.1 21-8.7Z" />
      </g>
      <ellipse cx="32" cy="133.5" rx="21" ry="4.6" fill={`url(#${id}-brass)`} opacity={lit ? 1 : 0.62} />
      <ellipse cx="32" cy="133.3" rx="17.8" ry="3.3" fill="#1c1108" opacity="0.72" />
      <ellipse cx="32" cy="133.6" rx="13.6" ry="2.9" fill={wax} opacity="0.92" />

      {/* Wax */}
      <path d={pillar} fill={wax} />
      {drips.map(([x, w, length]) => (
        <path
          key={x}
          d={`M${x - w} ${top + 1}l${-0.4} ${length}a${w + 0.6} ${w + 1.4} 0 0 0 ${2 * w + 0.8} 0l-.4${-length}Z`}
          fill={wax}
          stroke={lit ? "#a27a45" : "#1d1713"}
          strokeOpacity="0.4"
          strokeWidth="0.5"
        />
      ))}
      <path d={pillar} fill={`url(#${id}-round)`} />

      {/* Wick */}
      <path
        d={`M32 ${top + 1.5}q-.3-4 .9-8`}
        fill="none"
        stroke={lit ? "#2b160c" : "#0d0a08"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {lit ? (
        <g transform={`translate(32.4 ${top - 3})`}>
          <Flame id={id} scale={light === "low" ? 0.6 : 1.12} />
          <path d="M-.3 3q-.2-3.4.7-6.4" fill="none" stroke="#3a1a0c" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        </g>
      ) : (
        <path
          className="candle-smoke"
          d={`M32.9 ${top - 8}c-5-7 5-11 .5-19s4-11 1-18`}
          fill="none"
          stroke="#b8a995"
          strokeWidth="1.8"
          strokeLinecap="round"
          filter={`url(#${id}-haze)`}
        />
      )}
    </svg>
  );
}

function describe(value: number) {
  return `${value} out of ${COUNT} candles`;
}

interface CandleRatingProps {
  /** 0 to 5. In read-only use, halves show as a low flame. */
  value: number;
  /** Pass a handler to make the candles choosable. Without one they are read-only. */
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
  /** What is being rated, for screen readers. */
  label?: string;
  className?: string;
}

export function CandleRating({ value, onChange, size = "md", label = "Rating", className = "" }: CandleRatingProps) {
  const id = `c${useId().replace(/\W/g, "")}`;
  const [preview, setPreview] = useState<number | null>(null);
  const shown = preview ?? value;

  const timing = (i: number) =>
    ({
      "--sway": `${CANDLES[i].sway}s`,
      "--flicker": `${CANDLES[i].flicker}s`,
      "--delay": `${CANDLES[i].delay}s`,
    }) as CSSProperties;

  if (!onChange) {
    return (
      <span role="img" aria-label={`${label}: ${describe(value)}`} className={`candles ${className}`} data-size={size}>
        {CANDLES.map((_, i) => {
          const light = lightFor(i, value);
          return (
            <span key={i} className="candle" data-lit={light !== "out"} style={timing(i)}>
              <Candle id={id} index={i} light={light} withDefs={i === 0} />
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span
      role="radiogroup"
      aria-label={label}
      className={`candles ${className}`}
      data-size={size}
      onPointerLeave={() => setPreview(null)}
    >
      {CANDLES.map((_, i) => {
        const light = lightFor(i, shown);
        return (
          <label
            key={i}
            className="candle"
            data-lit={light !== "out"}
            style={timing(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(i + 1)}
          >
            <input
              type="radio"
              name={id}
              className="sr-only"
              value={i + 1}
              checked={value === i + 1}
              onChange={() => {
                setPreview(null);
                onChange(i + 1);
              }}
              aria-label={i === 0 ? "1 candle" : `${i + 1} candles`}
            />
            <Candle id={id} index={i} light={light} withDefs={i === 0} />
          </label>
        );
      })}
    </span>
  );
}
