import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { MoreToRead } from "@/components/more-to-read";
import { Reader } from "@/components/reader";
import { ReadingBar } from "@/components/reading-bar";
import { VoteButton } from "@/components/vote-button";
import { articlePiece, essayId, getArticle, getArticles } from "@/data";
import { site } from "@/lib/site";
import { countWords, formatDate, formatNumber, plural, readingMinutes } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/essays/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const url = `/essays/${article.slug}`;
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.summary,
      publishedTime: article.date,
      authors: [site.author],
    },
  };
}

export default async function EssayPage({ params }: PageProps<"/essays/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const id = essayId(article.slug);
  const words = countWords(article.body);

  return (
    <>
      <JsonLd
        data={{
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          url: `${site.url}/essays/${article.slug}`,
          datePublished: article.date,
          author: { "@type": "Person", name: site.author },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <article className="canvas">
        <ReadingBar back={{ href: "/essays", label: "All essays" }} voteId={id} baseVotes={article.votes} />
        <header className="wrap max-w-5xl pt-14 text-center lg:pt-20">
          <h1 className="text-[clamp(2.2rem,1.4rem+3vw,3.9rem)]">{article.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-xl italic text-soft">{article.summary}</p>
          <ul className="ui mt-6 flex flex-wrap justify-center gap-3">
            <li className="border border-line px-3 py-1">{plural(readingMinutes(words), "minute")} to read</li>
            <li className="border border-line px-3 py-1">{formatNumber(words)} words</li>
          </ul>
        </header>
        <div className="py-14 lg:py-16">
          <Reader
            id={id}
            paragraphs={article.body}
            marginNotes={article.marginNotes}
            insert={{ after: 2, node: <AdSlot variant="in-article" className="my-12" /> }}
          />
          <footer className="wrap mt-14 flex flex-col items-center gap-5">
            <VoteButton id={id} base={article.votes} />
            <p className="ui text-soft">
              By {site.author}, {formatDate(article.date)}
            </p>
          </footer>
        </div>
      </article>
      <div className="glow">
        <div className="wrap py-20">
          <MoreToRead current={articlePiece(article)} />
        </div>
      </div>
    </>
  );
}
