import Link from "next/link";
import type { Piece } from "@/data";
import { plural } from "@/lib/text";
import { CandleRating } from "./candle-rating";
import { Cover } from "./cover";
import { VoteTotal } from "./vote-button";

/** Books are different sizes. Picked from the title, so a book keeps its height. */
const WIDTHS = ["w-[min(84%,11.6rem)]", "w-[min(76%,10.3rem)]", "w-[min(88%,12rem)]", "w-[min(80%,10.9rem)]"];
const widthFor = (title: string) =>
  WIDTHS[[...title].reduce((sum, c) => sum + c.charCodeAt(0), 0) % WIDTHS.length];

/** A book standing on the ledge, with its caption below. */
export function PieceCard({ piece }: { piece: Piece }) {
  return (
    <li className="group relative flex flex-col">
      <div className="ledge-books h-[clamp(13.5rem,38vw,19rem)] px-3 sm:h-[19rem]">
        <div
          className={`${widthFor(piece.title)} origin-bottom transition-transform duration-300 ease-out group-hover:-translate-y-2`}
        >
          <Cover piece={piece} sizes="190px" />
        </div>
      </div>
      <div className="px-2 pb-12 pt-5 sm:px-4">
        <h3 className="text-[1.15rem] leading-snug">
          <Link href={piece.href} className="after:absolute after:inset-0 hover:text-accent">
            {piece.title}
          </Link>
        </h3>
        <p className="mt-1 italic leading-snug text-soft">{piece.byline}</p>
        {piece.rating !== undefined ? (
          <CandleRating size="sm" value={piece.rating} label={`Rating of ${piece.title}`} className="mt-3" />
        ) : (
          <p className="ui mt-3 text-soft">
            {piece.parts ? plural(piece.parts, "part") : `${piece.minutes} min read`}
            {piece.kind === "story" && (
              <VoteTotal ids={piece.voteIds} base={piece.baseVotes} prefix=", " hideZero />
            )}
          </p>
        )}
      </div>
    </li>
  );
}
