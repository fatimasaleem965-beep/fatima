"use client";

import { formatNumber, plural } from "@/lib/text";
import { useVotes } from "@/lib/votes-client";

function FlameIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 16 24" className="h-[1.35rem] w-auto" aria-hidden="true">
      <path
        d="M8 23C3 22 .8 17.8 2 13.2 3 9.6 6 8.4 6.2 1c3.2 2.2 4 5.2 4.4 7.8.9-.7 1.3-1.6 1.5-2.6 1.6 2.4 2.7 5.2 2.3 8.6C13.9 19.5 11.8 22.4 8 23Z"
        fill={filled ? "#f08c28" : "none"}
        stroke={filled ? "#b5421a" : "currentColor"}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {filled && (
        <path d="M8 21.5c-2.2-.7-3-2.7-2.4-4.8.4-1.5 1.6-2.2 2-4.3 1.7 1.3 3.3 3.1 3.2 5.4-.1 2-1.2 3.3-2.8 3.7Z" fill="#ffe9ad" />
      )}
    </svg>
  );
}

export function VoteButton({ id, base = 0, className = "" }: { id: string; base?: number; className?: string }) {
  const { total, voted, toggle } = useVotes([id], base);
  const on = voted(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => void toggle(id)}
      className={`button button-quiet ${className}`}
      title={on ? "Take back your vote" : "Vote for this"}
    >
      <FlameIcon filled={on} />
      <span>{on ? "Voted" : "Vote"}</span>
      <span className="tabular-nums text-accent" aria-label={plural(total, "vote")}>
        {formatNumber(total)}
      </span>
    </button>
  );
}

/** The total across every part of a piece, for cards. */
export function VoteTotal({
  ids,
  base = 0,
  prefix = "",
  hideZero = false,
}: {
  ids: string[];
  base?: number;
  prefix?: string;
  hideZero?: boolean;
}) {
  const { total } = useVotes(ids, base);
  if (hideZero && total === 0) return null;
  return (
    <span>
      {prefix}
      {plural(total, "vote")}
    </span>
  );
}
