import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { AffiliateBookCard } from "@/components/affiliate-book-card";
import { CandleRating } from "@/components/candle-rating";
import { Cover } from "@/components/cover";
import { JsonLd } from "@/components/json-ld";
import { MoreToRead } from "@/components/more-to-read";
import { Reader } from "@/components/reader";
import { ReaderRating } from "@/components/reader-rating";
import { ReadingBar } from "@/components/reading-bar";
import { VoteButton } from "@/components/vote-button";
import { getReview, getReviews, reviewId, reviewPiece } from "@/data";
import { site } from "@/lib/site";
import { countWords, formatDate, plain, plural, readingMinutes } from "@/lib/text";

export const dynamicParams = false;

export function generateStaticParams() {
  return getReviews().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/reviews/[slug]">): Promise<Metadata> {
  const review = getReview((await params).slug);
  if (!review) return {};
  const title = `${review.title} by ${review.bookAuthor}, reviewed`;
  const url = `/reviews/${review.slug}`;
  return {
    title,
    description: review.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: review.headline,
      description: review.summary,
      publishedTime: review.date,
      authors: [site.author],
    },
  };
}

export default async function ReviewPage({ params }: PageProps<"/reviews/[slug]">) {
  const review = getReview((await params).slug);
  if (!review) notFound();
  const id = reviewId(review.slug);
  const piece = reviewPiece(review);
  const minutes = readingMinutes(countWords(review.body));

  return (
    <>
      <JsonLd
        data={{
          "@type": "Review",
          name: review.headline,
          url: `${site.url}/reviews/${review.slug}`,
          datePublished: review.date,
          author: { "@type": "Person", name: site.author },
          publisher: { "@type": "Organization", name: site.name },
          reviewBody: plain(review.body.join("\n\n")),
          reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5, worstRating: 0 },
          itemReviewed: {
            "@type": "Book",
            name: review.title,
            author: { "@type": "Person", name: review.bookAuthor },
            isbn: review.edition.isbn13,
          },
        }}
      />

      <article>
        <header className="glow">
          <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[15rem_1fr] md:gap-16 lg:py-20">
            <div className="mx-auto w-48 md:w-full">
              <Cover piece={piece} sizes="240px" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-xl italic text-brass">
                {review.title}, by {review.bookAuthor}, {review.firstPublished}
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,1.2rem+3.2vw,3.9rem)]">{review.headline}</h1>
              <CandleRating size="lg" value={review.rating} label="Rating" className="mt-8" />
              <p className="ui mt-6 text-soft">
                {site.author} gave it {review.rating} out of 5 on {formatDate(review.date)}. {plural(minutes, "minute")}{" "}
                to read.
              </p>
            </div>
          </div>
        </header>

        <div className="canvas">
          <ReadingBar back={{ href: "/reviews", label: "All reviews" }} voteId={id} baseVotes={review.votes} />
          <div className="py-14 lg:py-20">
            {review.epigraph && (
              <div className="prose wrap">
                <div className="para mb-12">
                  <blockquote className="pull text-[1.35em] leading-snug">
                    <p className="text-balance">“{review.epigraph.text}”</p>
                    <footer className="ui mt-3 not-italic text-soft">{review.epigraph.source}</footer>
                  </blockquote>
                </div>
              </div>
            )}
            <Reader
              id={id}
              paragraphs={review.body}
              marginNotes={review.marginNotes}
              insert={{ after: 2, node: <AdSlot variant="in-article" className="my-12" /> }}
            />
            <div className="wrap mt-12 flex justify-center">
              <VoteButton id={id} base={review.votes} />
            </div>
          </div>
        </div>
      </article>

      <div className="glow">
        <div className="wrap space-y-20 py-20">
          <section aria-labelledby="critic">
            <h2 id="critic" className="text-3xl">
              Critic’s notes
            </h2>
            <dl className="mt-8 grid gap-10 md:grid-cols-3">
              {review.criticNotes.map((note) => (
                <div key={note.heading} className="border-t border-brass/50 pt-5">
                  <dt className="text-xl italic text-brass">{note.heading}</dt>
                  <dd className="mt-2 text-lg leading-relaxed">{note.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <ReaderRating id={id} title={review.title} />

          <AffiliateBookCard
            title={review.title}
            author={review.bookAuthor}
            edition={review.edition}
            cover={<Cover piece={piece} sizes="144px" />}
          />

          <MoreToRead current={piece} />
        </div>
      </div>
    </>
  );
}
