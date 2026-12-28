import { notFound } from "next/navigation";
import { getReview, getReviews } from "@/data";
import { shareCard, shareCardSize } from "@/lib/share-card";

export const size = shareCardSize;
export const contentType = "image/png";
export const alt = "The title beside a painting of a lit candle and old books";

export function generateStaticParams() {
  return getReviews().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const review = getReview((await params).slug);
  if (!review) notFound();
  return shareCard({ title: review.headline, line: `${review.title}, by ${review.bookAuthor}`, rating: review.rating });
}
