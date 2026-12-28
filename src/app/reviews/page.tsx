import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { PageHeading } from "@/components/page-heading";
import { ShelfBrowser } from "@/components/shelf-browser";
import { getReviews, reviewPiece } from "@/data";
import { shelves } from "@/data/shelves";

export const metadata: Metadata = {
  title: "Book reviews",
  description:
    "Reviews of classic novels, Renaissance tragedy and modern drama, each rated out of five candles, with notes in the margins.",
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews" },
};

export default function ReviewsPage() {
  const pieces = getReviews().map(reviewPiece);
  const used = shelves.filter((s) => pieces.some((p) => p.shelf === s.id));

  return (
    <div className="glow">
      <div className="wrap flex gap-14 py-14 lg:py-20 2xl:max-w-[98rem]">
        <div className="min-w-0 flex-1">
          <ShelfBrowser
            pieces={pieces}
            shelves={used}
            heading={<PageHeading title="Book reviews" />}
            intro="Every book is rated out of five candles. A low flame is a half."
          />
        </div>
        <div className="hidden w-[22rem] shrink-0 empty:hidden 2xl:block">
          <AdSlot variant="sidebar" className="sticky top-8" />
        </div>
      </div>
    </div>
  );
}
