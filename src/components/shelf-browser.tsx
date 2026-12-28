"use client";

import { useSearchParams } from "next/navigation";
import { type ReactNode, Suspense, useState } from "react";
import type { Piece } from "@/data";
import type { Shelf, ShelfId } from "@/data/types";
import { Flower } from "./flower";
import { PieceCard } from "./piece-card";

type Choice = ShelfId | "all";

interface ShelfBrowserProps {
  pieces: Piece[];
  shelves: Shelf[];
  heading: ReactNode;
  /** Shown beside the heading until a shelf is chosen. */
  intro: string;
}

function Browser({ pieces, shelves, heading, intro, initial }: ShelfBrowserProps & { initial: string | null }) {
  const [choice, setChoice] = useState<Choice>(shelves.find((s) => s.id === initial)?.id ?? "all");
  const shelf = shelves.find((s) => s.id === choice);
  const shown = shelf ? pieces.filter((p) => p.shelf === shelf.id) : pieces;

  function choose(next: Choice) {
    setChoice(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("shelf");
    else url.searchParams.set("shelf", next);
    window.history.replaceState(null, "", url);
  }

  return (
    <div>
      <div className="grid gap-x-12 gap-y-5 md:grid-cols-2 md:items-end">
        {heading}
        <div className="flex min-h-24 items-center gap-5 md:justify-end" aria-live="polite">
          {shelf && <Flower id={shelf.flower} className="h-24 w-auto shrink-0 text-brass" />}
          <p className="max-w-sm text-soft">
            {shelf ? (
              <>
                <span className="block text-xl italic text-brass">{shelf.motto}</span>
                {shelf.description}
              </>
            ) : (
              intro
            )}
          </p>
        </div>
      </div>

      <div role="group" aria-label="Filter by shelf" className="mt-8 flex flex-wrap gap-3">
        {[{ id: "all" as const, name: "Everything" }, ...shelves].map(({ id, name }) => (
          <button
            key={id}
            type="button"
            aria-pressed={choice === id}
            onClick={() => choose(id)}
            className="pill"
          >
            {name}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((piece) => (
          <PieceCard key={piece.id} piece={piece} />
        ))}
      </ul>
    </div>
  );
}

function BrowserFromAddress(props: ShelfBrowserProps) {
  return <Browser {...props} initial={useSearchParams().get("shelf")} />;
}

/** A filterable shelf of books. The choice is kept in the address, so it can be linked to. */
export function ShelfBrowser(props: ShelfBrowserProps) {
  return (
    <Suspense fallback={<Browser {...props} initial={null} />}>
      <BrowserFromAddress {...props} />
    </Suspense>
  );
}
