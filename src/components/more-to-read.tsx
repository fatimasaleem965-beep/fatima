import { getPieces, type Piece } from "@/data";
import { PieceCard } from "./piece-card";

/** Four more pieces: the same shelf first, then the newest of everything else. */
export function MoreToRead({ current }: { current: Piece }) {
  const others = getPieces().filter((p) => p.id !== current.id);
  const picks = [
    ...others.filter((p) => p.shelf === current.shelf),
    ...others.filter((p) => p.shelf !== current.shelf),
  ].slice(0, 4);

  return (
    <section aria-labelledby="more">
      <h2 id="more" className="text-3xl">
        Something else to read
      </h2>
      <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4">
        {picks.map((piece) => (
          <PieceCard key={piece.id} piece={piece} />
        ))}
      </ul>
    </section>
  );
}
