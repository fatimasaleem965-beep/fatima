import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { CandleRating } from "@/components/candle-rating";
import { Cover } from "@/components/cover";
import { CuratedShelves } from "@/components/curated-shelves";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { NewsletterDispatch } from "@/components/newsletter-dispatch";
import { ShelfBrowser } from "@/components/shelf-browser";
import { getPieces, getReviews, reviewPiece } from "@/data";
import { shelves } from "@/data/shelves";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Frontispiece() {
  const pieces = getPieces();
  // The newest review or story opens the site. An essay never does.
  const latest = pieces.find((p) => p.kind !== "essay") ?? pieces[0];
  const review = getReviews().find((r) => r.slug !== latest.href.split("/").pop());

  return (
    <>
      <JsonLd data={{ "@type": "WebSite", name: site.name, url: site.url, description: site.description }} />
      <Hero piece={latest} />

      {review && (
        <section className="glow py-20 lg:py-28">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
            <Link href={`/reviews/${review.slug}`} tabIndex={-1} aria-hidden="true" className="mx-auto w-52 lg:w-full">
              <Cover piece={reviewPiece(review)} sizes="272px" />
            </Link>
            <div>
              <CandleRating size="lg" value={review.rating} label={`Rating of ${review.title}`} className="-ml-2" />
              <h2 className="mt-7 max-w-3xl text-[clamp(1.9rem,1.2rem+2.4vw,3.25rem)]">
                <Link href={`/reviews/${review.slug}`} className="hover:text-brass">
                  {review.headline}
                </Link>
              </h2>
              <p className="mt-4 text-xl italic text-brass">
                On {review.title}, by {review.bookAuthor}
              </p>
              <p className="mt-4 max-w-2xl text-xl leading-relaxed text-bone/90">{review.summary}</p>
              <Link href={`/reviews/${review.slug}`} className="button mt-8">
                Read the review
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="wrap py-4 empty:hidden">
        <AdSlot variant="banner" />
      </div>

      <section className="wrap pb-8 pt-20 lg:pt-28">
        <ShelfBrowser
          pieces={pieces}
          shelves={[...shelves]}
          heading={<h2 className="text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]">The shelves</h2>}
          intro="In Hamlet, Ophelia hands out flowers and tells you what each one is for. Here every shelf has one."
        />
      </section>

      <section className="glow border-t border-line py-20 lg:py-28">
        <div className="wrap">
          <h2 className="mb-12 text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]">Three piles by the bed</h2>
          <CuratedShelves />
        </div>
      </section>

      <section className="wrap max-w-5xl py-20 lg:py-28">
        <NewsletterDispatch />
      </section>
    </>
  );
}
