import Image from "next/image";
import type { ReactNode } from "react";
import type { Piece } from "@/data";
import type { ClothCover, MotifId } from "@/data/types";
import { Flower } from "./flower";

/** Designs stamped on the review bindings. Each one is a clue to the book. */
function motif(id: MotifId): ReactNode {
  switch (id) {
    case "willow": {
      const strands = [14, 23, 31, 40, 50, 60, 69, 77, 86];
      return (
        <>
          <path d="M58 100C62 76 54 60 60 40 63 28 60 20 54 14M60 40C50 30 38 26 26 28M59 46c8-12 18-16 28-14" strokeWidth="2.4" />
          {strands.map((x, i) => {
            const top = 24 + Math.abs(i - 4) * 2.6;
            const drop = 44 + ((i * 7) % 16);
            return (
              <path
                key={x}
                d={`M${x < 50 ? x + 8 : x - 6} ${top}C${x} ${top + 12} ${x + 2} ${top + 30} ${x - 1} ${top + drop}`}
                strokeDasharray="4.5 1.6"
                strokeWidth="1.7"
              />
            );
          })}
          <path d="M8 104c8-3 14 3 22 0s14 3 22 0 14 3 22 0 12 2 18 0M18 111c8-3 14 3 22 0s14 3 22 0 12 2 16 0" />
        </>
      );
    }
    case "lattice":
      return (
        <>
          <path d="M20 112V48C20 24 36 10 50 10s30 14 30 38v64Z" strokeWidth="2.2" />
          <path d="M25 108V49C25 28 39 15 50 15s25 13 25 34v59Z" />
          <path d="M25 58l25-27 25 27M25 82l25-27 25 27M25 106l25-27 25 27M25 58l45 50M25 82l22 26M31 32l44 50M75 58l-45 50M75 82l-22 26M69 32L25 82" />
          <path d="M94 6C84 20 78 30 62 40 54 46 48 58 36 62M74 29c-6-1-10-6-11-12M62 40c-1 8 3 12 8 14M50 52c-6-2-9-6-9-11" strokeWidth="2.6" />
        </>
      );
    case "apricots":
      return (
        <>
          <path d="M8 22C30 20 56 26 88 14M34 21c2 10 2 14 4 22M62 21c0 12 2 22 0 32" strokeWidth="2.2" />
          <circle cx="38" cy="61" r="18" />
          <path d="M38 43c-6 10-6 24 1 36M27 55c-2 4-2 9 0 13" />
          <circle cx="66" cy="75" r="20" />
          <path d="M63 55c6 10 8 26 2 40M78 67c2 5 2 11-1 16" />
          <path d="M14 21C8 30 8 42 14 50c7-8 7-20 0-29Zm0 0v25M50 22C48 10 40 4 30 4c0 10 8 18 20 18Zm0 0L34 7M84 15c8 6 11 16 8 26-10-4-14-14-8-26Zm0 0l7 22" />
        </>
      );
    case "frame":
      return (
        <>
          <rect x="16" y="16" width="68" height="90" strokeWidth="2.4" />
          <rect x="22" y="22" width="56" height="78" />
          <ellipse cx="50" cy="62" rx="21" ry="30" />
          <path d="M16 16c10 0 12 8 6 14M84 16c-10 0-12 8-6 14M16 106c10 0 12-8 6-14M84 106c-10 0-12-8-6-14M50 8c-8 0-12 4-14 8h28c-2-4-6-8-14-8Z" />
          <path d="M30 40c10 6 14 20 8 40M38 34c12 8 16 28 8 56M50 32c10 12 12 34 5 60M60 36c7 10 9 28 5 48" />
        </>
      );
    case "door":
      return (
        <>
          <path d="M24 108V12h46v96" strokeWidth="2.2" />
          <path d="M24 12l28 9v95l-28-8" strokeWidth="2.2" />
          <path d="M29 24l17 5v32l-17-3ZM29 66l17 3v35l-17-5Z" />
          <circle cx="47.5" cy="65" r="1.8" fill="currentColor" stroke="none" />
          <path d="M52 108h18M52 116l42-8M56 28v80M61 24v84M66 20v88" strokeDasharray="1.5 3" />
          <path d="M6 108h18M70 108h24" />
        </>
      );
    case "lantern":
      return (
        <>
          <path d="M50 2v20M42 22h16v5H42ZM43 90h14v5H43Z" strokeWidth="2" />
          <ellipse cx="50" cy="58.5" rx="34" ry="32" />
          <path d="M42 28C24 40 24 78 42 90M58 28c18 12 18 50 0 62M50 27v63" />
          <path d="M31 36c12 4 26 4 38 0M20 47c18 5 42 5 60 0M16 58c20 6 48 6 68 0M19 70c18 6 44 6 62 0M29 82c12 4 30 4 42 0" />
          <path d="M50 95v8M46 103h8l1 13M50 103v14M46 103l-1 13" />
          <path d="M12 18c4-4 7-3 8 1 2-4 6-4 8 0-4 1-6 3-8 6-2-3-4-5-8-7ZM84 98c3-3 5-2 6 1 1-3 4-3 6 0-3 1-5 2-6 4-1-2-3-4-6-5Z" />
        </>
      );
  }
}

function ClothBinding({ title, byline, cover }: { title: string; byline: string; cover: ClothCover }) {
  const long = title.length > 18;
  return (
    <div className="cover cover-cloth" style={{ backgroundColor: cover.cloth, color: cover.foil }}>
      <div className="absolute inset-y-[5cqw] left-[11cqw] right-[5cqw] border border-current opacity-90" />
      <div className="absolute inset-y-[7cqw] left-[13cqw] right-[7cqw] flex flex-col items-center justify-between border border-current px-[4cqw] py-[8cqw] text-center">
        <span className="cover-title" style={{ fontSize: long ? "9.6cqw" : "13cqw" }}>
          {title}
        </span>
        <svg
          viewBox="0 0 100 120"
          className="w-[42cqw]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {motif(cover.motif)}
        </svg>
        <span className="font-prose leading-tight" style={{ fontSize: "7.4cqw" }}>
          {byline}
        </span>
      </div>
    </div>
  );
}

function PaintedCover({ title, src, sizes, priority }: { title: string; src: string; sizes: string; priority?: boolean }) {
  return (
    <div className="cover bg-panel">
      <Image src={src} alt="" fill sizes={sizes} priority={priority} className="object-cover object-bottom" />
      <div className="absolute inset-0 bg-linear-to-b from-ground/80 via-ground/15 to-transparent" />
      <span
        className="cover-title absolute inset-x-[8cqw] top-[10cqw] text-center text-bone"
        style={{ fontSize: "13cqw" }}
      >
        {title}
      </span>
    </div>
  );
}

function Pamphlet({ title }: { title: string }) {
  return (
    <div className="cover pamphlet text-ink">
      <div className="absolute inset-[6cqw] flex flex-col items-center justify-between border-[3px] border-double border-umber/60 px-[6cqw] py-[9cqw] text-center">
        <span className="cover-title" style={{ fontSize: title.length > 30 ? "10cqw" : "11.5cqw" }}>
          {title}
        </span>
        <Flower id="pansy" className="w-[34cqw] text-umber" />
        <span className="font-prose italic" style={{ fontSize: "8cqw" }}>
          An essay
        </span>
      </div>
    </div>
  );
}

/** Reviews get stamped cloth, stories a painted jacket, essays a paper pamphlet. Decorative. */
export function Cover({ piece, sizes = "240px", priority }: { piece: Piece; sizes?: string; priority?: boolean }) {
  return (
    <div aria-hidden="true">
      {piece.cover ? (
        <ClothBinding title={piece.title} byline={piece.byline} cover={piece.cover} />
      ) : piece.art ? (
        <PaintedCover title={piece.title} src={piece.art.src} sizes={sizes} priority={priority} />
      ) : (
        <Pamphlet title={piece.title} />
      )}
    </div>
  );
}
