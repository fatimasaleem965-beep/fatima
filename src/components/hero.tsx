"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { type CSSProperties, useId, useState } from "react";
import type { Piece } from "@/data";
import { plural } from "@/lib/text";
import { CandleRating } from "./candle-rating";
import { Flame, FlameDefs } from "./flame";

const ALT =
  "A still life in oils: a candle in a brass holder, old leather books, apricots, a pewter cup and scattered pansies on a dark table.";

export function Hero({ piece }: { piece: Piece }) {
  const id = `h${useId().replace(/\W/g, "")}`;
  const [lit, setLit] = useState(true);
  const [touched, setTouched] = useState(false);

  const { props: tall } = getImageProps({
    src: "/art/still-life-tall.webp",
    alt: ALT,
    width: 952,
    height: 1190,
    sizes: "100vw",
  });
  const {
    props: { srcSet: wideSet, sizes: wideSizes },
  } = getImageProps({
    src: "/art/still-life-wide.webp",
    alt: ALT,
    width: 2000,
    height: 1125,
    sizes: "max(100vw, 178vh)",
  });

  const isStory = piece.kind === "story";

  return (
    <section className="hero" data-lit={lit}>
      <div className="wrap pointer-events-none relative flex flex-col justify-start pt-32 lg:h-full lg:pt-[max(9rem,21cqh)]">
        <div className="pointer-events-auto max-w-xl lg:max-w-[min(38rem,46cqw)]">
          <h1 className="text-[clamp(2.75rem,1.4rem+4.6vw,5.75rem)] font-medium leading-[1.02] text-bone">
            {piece.title}
          </h1>
          <p className="mt-5 text-2xl italic text-brass">
            {isStory
              ? `A new short story${piece.parts && piece.parts > 1 ? ` in ${piece.parts} parts` : ""}`
              : (piece.headline ?? piece.byline)}
          </p>
          {piece.rating !== undefined && (
            <CandleRating value={piece.rating} label={`Rating of ${piece.title}`} className="mt-5" />
          )}
          <p className="mt-4 max-w-[34rem] text-xl leading-relaxed text-bone/90">{piece.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={piece.href} className="button min-h-13 px-7 text-lg">
              {isStory ? "Read the story" : piece.kind === "review" ? "Read the review" : "Read the essay"}
            </Link>
            <span className="ui text-stone">{plural(piece.minutes, "minute")} by candlelight</span>
          </div>
        </div>
      </div>

      <div className="hero-stage">
        <picture>
          <source media="(min-width: 64rem)" srcSet={wideSet} sizes={wideSizes} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt and sizes come from getImageProps */}
          <img {...tall} loading="eager" fetchPriority="high" />
        </picture>
        <div className="hero-shade" />
        <div className="hero-breath">
          <div
            className="flame-halo size-full rounded-full"
            style={{ "--flicker": "2.9s", background: "inherit" } as CSSProperties}
          />
        </div>
        <button
          type="button"
          className="hero-flame"
          aria-pressed={!lit}
          title={lit ? "Put out the candle" : "Light the candle"}
          onClick={() => {
            setLit(!lit);
            setTouched(true);
          }}
        >
          <span className="sr-only">Put out the candle</span>
          <svg viewBox="-35 -45 70 58" aria-hidden="true" style={{ "--sway": "4.1s" } as CSSProperties}>
            <defs>
              <FlameDefs id={id} softness={0.8} />
              <filter id={`${id}-haze`} x="-200%" y="-20%" width="500%" height="140%">
                <feGaussianBlur stdDeviation="0.8" />
              </filter>
            </defs>
            {lit ? (
              <Flame id={id} scale={0.92} />
            ) : (
              touched && (
                <path
                  className="hero-smoke"
                  d="M0 -2c-5-7 5-11 .5-19s4-11 1-18"
                  fill="none"
                  stroke="#b8a995"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  filter={`url(#${id}-haze)`}
                />
              )
            )}
          </svg>
        </button>
      </div>
    </section>
  );
}
