import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { Cover } from "@/components/cover";
import { PageHeading } from "@/components/page-heading";
import { VoteTotal } from "@/components/vote-button";
import { getStories, partHref, storyPiece } from "@/data";
import { countWords, formatNumber, plural } from "@/lib/text";

export const metadata: Metadata = {
  title: "Short stories",
  description:
    "Original short stories published in parts, to read by candlelight or on parchment. Vote for a part, or write in the margin.",
  alternates: { canonical: "/stories" },
  openGraph: { url: "/stories" },
};

export default function StoriesPage() {
  const stories = getStories();
  return (
    <div className="glow">
      <div className="wrap py-14 lg:py-20">
        <PageHeading title="Short stories">
          Published in parts. Vote for the ones you like, and write in the margins as you go.
        </PageHeading>

        <ul className="mt-14 space-y-16 lg:space-y-24">
          {stories.map((story, i) => {
            const piece = storyPiece(story);
            const words = countWords(story.chapters.flatMap((c) => c.body));
            const several = story.chapters.length > 1;
            return (
              <li key={story.slug}>
                <article className="grid items-center gap-8 md:grid-cols-[17rem_1fr] md:gap-14">
                  <Link href={piece.href} tabIndex={-1} aria-hidden="true" className="mx-auto w-56 md:w-full">
                    <Cover piece={piece} sizes="272px" priority={i === 0} />
                  </Link>
                  <div>
                    <h2 className="text-3xl sm:text-[2.6rem]">
                      <Link href={piece.href} className="hover:text-brass">
                        {story.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-2xl text-xl leading-relaxed">{story.summary}</p>
                    <p className="ui mt-5 flex flex-wrap gap-x-6 gap-y-1 text-brass">
                      <span>{plural(story.chapters.length, "part")}</span>
                      <span>{plural(piece.minutes, "minute")} to read</span>
                      <span>{formatNumber(words)} words</span>
                      <VoteTotal ids={piece.voteIds} base={piece.baseVotes} />
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {several ? (
                        story.chapters.map((chapter, n) => (
                          <Link
                            key={chapter.title}
                            href={partHref(story.slug, n + 1)}
                            className={n === 0 ? "button" : "button button-quiet"}
                          >
                            Part {n + 1}: {chapter.title}
                          </Link>
                        ))
                      ) : (
                        <Link href={piece.href} className="button">
                          Read the story
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-20 empty:hidden">
          <AdSlot variant="banner" />
        </div>
      </div>
    </div>
  );
}
