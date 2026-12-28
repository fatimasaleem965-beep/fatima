import Link from "next/link";
import type { CSSProperties } from "react";
import { getPiece } from "@/data";
import { curatedShelves } from "@/data/shelves";

const PAINTED = { cloth: "#3b2a1c", foil: "#d9b877" };
const PAPER = { cloth: "#6b5a43", foil: "#f0e2c2" };
const OFFSETS = ["mx-3", "ml-0 mr-6", "ml-5 mr-1", "ml-2 mr-4"];

/** Three short reading lists, as piles of books lying on their sides. */
export function CuratedShelves() {
  return (
    <div className="grid gap-x-12 gap-y-14 lg:grid-cols-3">
      {curatedShelves.map((shelf) => (
        <section key={shelf.title} className="flex flex-col">
          <h3 className="text-2xl">{shelf.title}</h3>
          <p className="mb-7 mt-2 text-lg italic text-soft">{shelf.note}</p>
          <ul className="mt-auto border-b-[6px] border-[#3a2718]">
            {shelf.items.map((id, i) => {
              const piece = getPiece(id);
              const { cloth, foil } = piece.cover ?? (piece.kind === "essay" ? PAPER : PAINTED);
              return (
                <li key={id} className={OFFSETS[i % OFFSETS.length]}>
                  <Link
                    href={piece.href}
                    className="spine"
                    style={{ backgroundColor: cloth, color: foil, "--foil": foil } as CSSProperties}
                  >
                    <span className="font-display text-[1.02rem] font-medium leading-tight">{piece.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
