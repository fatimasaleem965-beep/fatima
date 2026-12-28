/**
 * The flame itself: crimson-amber edge, gold body, incandescent core, and a
 * blurred halo. Shared by the rating candles and the frontispiece painting.
 * Drawn upwards from (0, 0), which is the foot of the flame, about 35 units tall.
 */

/** `softness` is the blur on the edges. Large flames need more of it to stay believable. */
export function FlameDefs({ id, softness = 0.55 }: { id: string; softness?: number }) {
  return (
    <>
      <linearGradient id={`${id}-edge`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#5a4a8c" stopOpacity="0.55" />
        <stop offset="0.14" stopColor="#d9661c" stopOpacity="0.9" />
        <stop offset="0.5" stopColor="#ef7a1e" />
        <stop offset="0.8" stopColor="#d23f16" />
        <stop offset="1" stopColor="#9c1c18" stopOpacity="0.7" />
      </linearGradient>
      <linearGradient id={`${id}-body`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#f2902a" stopOpacity="0.6" />
        <stop offset="0.3" stopColor="#ffc94f" />
        <stop offset="1" stopColor="#f59a25" />
      </linearGradient>
      <radialGradient id={`${id}-core`} cx="0.5" cy="0.62" r="0.62">
        <stop offset="0" stopColor="#fffdf3" />
        <stop offset="0.55" stopColor="#fff3c4" />
        <stop offset="1" stopColor="#ffd873" stopOpacity="0.85" />
      </radialGradient>
      <filter id={`${id}-glow`} x="-150%" y="-150%" width="400%" height="400%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id={`${id}-soft`} x="-40%" y="-20%" width="180%" height="140%">
        <feGaussianBlur stdDeviation={softness} />
      </filter>
    </>
  );
}

export function Flame({ id, scale = 1 }: { id: string; scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse
        className="flame-halo"
        cx="0"
        cy="-14"
        rx="13"
        ry="18"
        fill="#f0922e"
        filter={`url(#${id}-glow)`}
      />
      <g className="flame-sway">
        <g className="flame-flicker">
          <path
            d="M0 1.5C-6.8-.6-9-9.6-5.4-18.4-3.4-23.4-1.2-28 .5-36c1.4 7.4 3.6 11.6 5.4 16.8C8.9-10.4 6.6-.4 0 1.5Z"
            fill={`url(#${id}-edge)`}
            filter={`url(#${id}-soft)`}
          />
          <path
            d="M0 .4C-4.8-1-6.2-8.2-3.9-14.8-2.5-18.8-.9-22 .3-28c1.2 5.6 2.7 9 4 13C6.4-8.4 4.7-1 0 .4Z"
            fill={`url(#${id}-body)`}
            filter={`url(#${id}-soft)`}
          />
          <path
            d="M0-1.6C-3-2.8-3.7-7.4-2.4-11.6-1.6-14.4-.5-16.4.2-20.4 1-16.6 1.9-14.6 2.7-11.8 3.9-7.6 3-2.8 0-1.6Z"
            fill={`url(#${id}-core)`}
            filter={`url(#${id}-soft)`}
          />
        </g>
      </g>
    </g>
  );
}
