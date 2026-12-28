import { notFound } from "next/navigation";
import { getStory, getStories } from "@/data";
import { shareCard, shareCardSize } from "@/lib/share-card";

export const size = shareCardSize;
export const contentType = "image/png";
export const alt = "The title beside a painting of a lit candle and old books";

export function generateStaticParams() {
  return getStories().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  return shareCard({ title: story.title, line: "A short story" });
}
