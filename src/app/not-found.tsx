import type { Metadata } from "next";
import Link from "next/link";
import { CandleRating } from "@/components/candle-rating";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="glow">
      <div className="wrap py-24 text-center">
        <CandleRating size="lg" value={0} label="Candles lit" />
        <h1 className="mt-10 text-4xl sm:text-5xl">This page has been torn out</h1>
        <p className="mx-auto mt-4 max-w-lg text-xl text-soft">
          The address may be mistyped, or the piece may have moved to another shelf.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="button">
            Go to the front page
          </Link>
          <Link href="/reviews" className="button button-quiet">
            Browse the reviews
          </Link>
        </div>
      </div>
    </div>
  );
}
