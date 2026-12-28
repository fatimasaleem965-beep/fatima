import { notFound } from "next/navigation";
import { getArticle, getArticles } from "@/data";
import { shareCard, shareCardSize } from "@/lib/share-card";

export const size = shareCardSize;
export const contentType = "image/png";
export const alt = "The title beside a painting of a lit candle and old books";

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return shareCard({ title: article.title, line: "An essay" });
}
