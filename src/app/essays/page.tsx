import type { Metadata } from "next";
import { Flower } from "@/components/flower";
import { PageHeading } from "@/components/page-heading";
import { PieceCard } from "@/components/piece-card";
import { articlePiece, getArticles } from "@/data";

export const metadata: Metadata = {
  title: "Essays",
  description: "Essays on reading, on Shakespeare, and on how to get more out of a difficult page.",
  alternates: { canonical: "/essays" },
  openGraph: { url: "/essays" },
};

export default function EssaysPage() {
  return (
    <div className="glow">
      <div className="wrap py-14 lg:py-20">
        <div className="flex items-end justify-between gap-8">
          <PageHeading title="Essays">Arguments with books, and advice on reading them.</PageHeading>
          <Flower id="pansy" className="hidden h-32 w-auto text-brass sm:block" />
        </div>
        <ul className="mt-12 grid grid-cols-2 lg:grid-cols-4">
          {getArticles().map((article) => (
            <PieceCard key={article.slug} piece={articlePiece(article)} />
          ))}
        </ul>
      </div>
    </div>
  );
}
