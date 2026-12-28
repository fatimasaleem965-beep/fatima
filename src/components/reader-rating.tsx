"use client";

import { useStored } from "@/lib/storage";
import { CandleRating } from "./candle-rating";

const NONE: Record<string, number> = {};

/** Lets a reader light their own candles for a book. Remembered in their browser. */
export function ReaderRating({ id, title }: { id: string; title: string }) {
  const [ratings, update] = useStored<Record<string, number>>("ratings", NONE);
  const value = ratings[id] ?? 0;

  return (
    <div className="text-center">
      <h2 className="text-2xl sm:text-3xl">How many would you light?</h2>
      <CandleRating
        size="lg"
        value={value}
        onChange={(v) => update((r) => ({ ...r, [id]: v }))}
        label={`Your rating of ${title}`}
        className="mt-8"
      />
      <p className="ui mt-4 min-h-11 text-soft" aria-live="polite">
        {value ? (
          <>
            You gave it {value} of 5.{" "}
            <button
              type="button"
              className="link min-h-11 px-1"
              onClick={() => update((r) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== id)))}
            >
              Put them out
            </button>
          </>
        ) : (
          "Choose a candle to rate the book yourself."
        )}
      </p>
    </div>
  );
}
