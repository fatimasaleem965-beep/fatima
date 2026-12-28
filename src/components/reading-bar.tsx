"use client";

import Link from "next/link";
import { useStored } from "@/lib/storage";
import { VoteButton } from "./vote-button";

type Mode = "candlelight" | "parchment";

export function ParchmentToggle() {
  const [mode, setMode] = useStored<Mode>("reading", "candlelight");
  const on = mode === "parchment";

  function toggle() {
    const next: Mode = on ? "candlelight" : "parchment";
    if (next === "parchment") document.documentElement.dataset.reading = "parchment";
    else delete document.documentElement.dataset.reading;
    setMode(() => next);
  }

  return (
    <button type="button" role="switch" aria-checked={on} onClick={toggle} className="button button-quiet">
      <span
        aria-hidden="true"
        className={`relative inline-block h-5 w-9 border border-accent transition-colors ${on ? "bg-accent" : ""}`}
      >
        <span
          className={`absolute inset-y-[3px] left-[3px] w-3 transition-transform ${on ? "translate-x-4 bg-surface" : "bg-accent"}`}
        />
      </span>
      <span>
        Parchment<span className="hidden sm:inline"> mode</span>
      </span>
    </button>
  );
}

/** Stays at the top of the page while reading. */
export function ReadingBar({
  back,
  voteId,
  baseVotes,
}: {
  back: { href: string; label: string };
  voteId: string;
  baseVotes: number;
}) {
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-surface">
      <div className="wrap ui flex items-center justify-between gap-3 py-2.5">
        <Link href={back.href} className="link hidden sm:inline">
          {back.label}
        </Link>
        <div className="flex flex-1 items-center justify-between gap-3 sm:flex-none">
          <ParchmentToggle />
          <VoteButton id={voteId} base={baseVotes} />
        </div>
      </div>
    </div>
  );
}
