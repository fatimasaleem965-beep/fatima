import type { FlowerId } from "@/data/types";

/**
 * Ophelia's flowers, one for each shelf, drawn as a printer's engraving.
 * Line work only, so they take whatever colour the text around them has.
 */

const n = (value: number) => Number(value.toFixed(2));
const polar = (cx: number, cy: number, r: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return `${n(cx + r * Math.cos(a))} ${n(cy + r * Math.sin(a))}`;
};

function Rosemary() {
  const rows = Array.from({ length: 13 }, (_, i) => i);
  return (
    <>
      <path d="M50 116C49 84 52 48 50 12" />
      {rows.map((i) => {
        const y = 100 - i * 7;
        const reach = 21 - i * 0.95;
        return (
          <g key={i}>
            <path d={`M50.5 ${y}c${n(-reach * 0.4)}-1 ${n(-reach * 0.8)}-5 ${n(-reach)}-${n(reach * 0.55)}c${n(reach * 0.5)} 0 ${n(reach * 0.85)} 4 ${n(reach)} ${n(reach * 0.55)}`} />
            <path d={`M50.5 ${y - 3}c${n(reach * 0.4)}-1 ${n(reach * 0.8)}-5 ${n(reach)}-${n(reach * 0.55)}c${n(-reach * 0.5)} 0 ${n(-reach * 0.85)} 4 ${n(-reach)} ${n(reach * 0.55)}`} />
          </g>
        );
      })}
    </>
  );
}

function Pansy() {
  return (
    <>
      <path d="M50 78C52 90 48 104 53 117M51 100c7-10 17-12 25-8-4 8-14 13-25 8Z" />
      <path d="M44 37C32 35 23 29 23 19 23 7 40 2 48 11c2 3 3 6 3 9M51 20C50 9 61 1 71 7c11 7 8 24-10 30" />
      <path d="M47 42C39 32 17 32 13 45c-3 14 14 23 28 14M53 42c8-10 30-10 34 3 3 14-14 23-28 14" />
      <path d="M43 53C28 60 28 81 43 81c3 0 6-2 7-5 1 3 4 5 7 5 15 0 15-21 0-28" />
      <path
        d="M47 44c-6-4-15-3-21 2 6 4 15 4 21 0ZM53 44c6-4 15-3 21 2-6 4-15 4-21 0ZM50 49c-5 5-7 13-6 20l6-6 6 6c1-7-1-15-6-20Z"
        fill="currentColor"
        fillOpacity="0.55"
        strokeWidth="0.8"
      />
      <circle cx="50" cy="45" r="2.8" fill="currentColor" stroke="none" />
    </>
  );
}

function Columbine() {
  return (
    <>
      <path d="M50 26C52 10 66 8 72 18M50 26C48 66 54 92 46 116M49 88c-8-10-18-12-27-8 6 9 16 13 27 8Zm1 8c8-7 17-7 23-3-6 7-15 9-23 3Z" />
      <path d="M50 26c-12 2-18 12-16 26 6-2 10-6 16-14 6 8 10 12 16 14 2-14-4-24-16-26Z" />
      <path d="M36 32C28 26 27 16 31 11M43 28C38 20 39 12 43 7M57 28c5-8 4-16 0-21M64 32c8-6 9-16 5-21" />
      <path d="M34 52c-9 1-15 7-17 15 9 1 16-3 20-11M66 52c9 1 15 7 17 15-9 1-16-3-20-11M42 48c-4 8-3 18 3 24 5-6 6-14 5-24M58 48c4 8 3 18-3 24-5-6-6-14-5-24" />
      <path d="M48 72v9M50 70v14M52 72v9" strokeWidth="1" />
    </>
  );
}

function Daisy() {
  const petals = Array.from({ length: 17 }, (_, i) => (i * 360) / 17);
  return (
    <>
      <path d="M50 58C48 78 54 98 49 116M50 94c-7-8-17-9-25-4 7 8 17 10 25 4Z" />
      {petals.map((a) => (
        <path
          key={a}
          d={`M${polar(50, 34, 8.5, a - 5)}Q${polar(50, 34, 19, a - 12)} ${polar(50, 34, 26, a)}Q${polar(50, 34, 19, a + 12)} ${polar(50, 34, 8.5, a + 5)}`}
        />
      ))}
      <circle cx="50" cy="34" r="8" />
      <path d="M46 32h.1M50 30h.1M54 32h.1M48 36h.1M52 36h.1M50 34h.1M46 36h.1M54 36h.1" strokeWidth="2" />
    </>
  );
}

function Rue() {
  const leaves: [number, number, number, number][] = [
    [50, 22, 0, 1.05], [40, 32, -48, 0.9], [60, 32, 48, 0.9], [30, 50, -62, 1], [38, 44, -20, 0.75],
    [70, 50, 62, 1], [62, 44, 20, 0.75], [26, 72, -70, 0.95], [38, 64, -28, 0.8], [74, 72, 70, 0.95],
    [62, 64, 28, 0.8],
  ];
  return (
    <>
      <path d="M50 116C51 84 49 56 50 24M50 46L41 34M50 46l9-12M50 66C42 62 36 56 31 51M50 66c8-4 14-10 19-15M50 88C40 84 32 78 27 73M50 88c10-4 18-10 23-15M42 60l-3-14M58 60l3-14M41 82l-2-16M59 82l2-16" />
      {leaves.map(([x, y, turn, size]) => (
        <path
          key={`${x}-${y}`}
          transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}
          d="M0 3C-7-1-8.5-11-4-15.5-1.5-17.5 1.5-17.5 4-15.5 8.5-11 7-1 0 3ZM0 2v-12"
        />
      ))}
    </>
  );
}

const drawings: Record<FlowerId, () => React.JSX.Element> = {
  rosemary: Rosemary,
  pansy: Pansy,
  columbine: Columbine,
  daisy: Daisy,
  rue: Rue,
};

export function Flower({ id, className = "" }: { id: FlowerId; className?: string }) {
  const Drawing = drawings[id];
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <Drawing />
    </svg>
  );
}
