import Link from "next/link";
import { chapterId, partHref, storyPiece } from "@/data";
import type { Story } from "@/data/types";
import { site } from "@/lib/site";
import { countWords, formatDate, formatNumber, plural, readingMinutes } from "@/lib/text";
import { AdSlot } from "./ad-slot";
import { JsonLd } from "./json-ld";
import { MoreToRead } from "./more-to-read";
import { Reader } from "./reader";
import { ReadingBar } from "./reading-bar";
import { VoteButton } from "./vote-button";

/** One part of a story. Part 1 lives at /stories/[slug], the rest at /stories/[slug]/part-2 and on. */
export function ChapterPage({ story, part }: { story: Story; part: number }) {
  const chapter = story.chapters[part - 1];
  const total = story.chapters.length;
  const words = countWords(chapter.body);
  const id = chapterId(story.slug, part);
  const several = total > 1;

  return (
    <>
      <JsonLd
        data={{
          "@type": "ShortStory",
          name: story.title,
          url: `${site.url}${partHref(story.slug, part)}`,
          description: story.summary,
          datePublished: story.date,
          image: `${site.url}${story.art.src}`,
          author: { "@type": "Person", name: site.author },
          inLanguage: "en",
          ...(several && { position: part }),
        }}
      />

      <article className="canvas">
        <ReadingBar back={{ href: "/stories", label: "All stories" }} voteId={id} baseVotes={chapter.votes} />

        <header className="wrap pt-14 text-center lg:pt-20">
          <h1 className="text-[clamp(2.4rem,1.4rem+3.6vw,4.4rem)]">{story.title}</h1>
          {several && (
            <p className="mt-4 text-2xl italic text-accent">
              Part {part}, {chapter.title}
            </p>
          )}
          <ul className="ui mt-6 flex flex-wrap justify-center gap-3">
            <li className="border border-line px-3 py-1">{plural(readingMinutes(words), "minute")} to read</li>
            <li className="border border-line px-3 py-1">{formatNumber(words)} words</li>
          </ul>

          {several && (
            <nav aria-label="Parts of this story" className="mt-8 flex flex-wrap justify-center gap-3">
              {story.chapters.map((c, i) => (
                <Link
                  key={c.title}
                  href={partHref(story.slug, i + 1)}
                  aria-current={i + 1 === part ? "page" : undefined}
                  className="part-tab"
                >
                  Part {i + 1}
                </Link>
              ))}
            </nav>
          )}
        </header>

        <div className="py-14 lg:py-16">
          <Reader
            key={id}
            id={id}
            paragraphs={chapter.body}
            marginNotes={chapter.marginNotes}
            insert={{
              after: Math.floor(chapter.body.length / 2),
              node: <AdSlot variant="in-article" className="my-12" />,
            }}
          />

          <footer className="wrap mt-16 max-w-4xl">
            <div className="flex flex-col items-center gap-4 border-y border-line py-8 text-center">
              <p className="text-xl italic">{part < total ? "Liked this part?" : "That is the end. Liked it?"}</p>
              <VoteButton id={id} base={chapter.votes} />
            </div>

            {several && (
              <nav aria-label="Previous and next part" className="mt-8 grid gap-4 sm:grid-cols-2">
                {part > 1 ? (
                  <PartLink slug={story.slug} part={part - 1} title={story.chapters[part - 2].title} rel="prev" />
                ) : (
                  <span className="hidden sm:block" />
                )}
                {part < total && (
                  <PartLink slug={story.slug} part={part + 1} title={story.chapters[part].title} rel="next" />
                )}
              </nav>
            )}
            <p className="ui mt-8 text-center text-soft">
              By {site.author}, {formatDate(story.date)}
            </p>
          </footer>
        </div>
      </article>

      {part === total && (
        <div className="glow">
          <div className="wrap py-20">
            <MoreToRead current={storyPiece(story)} />
          </div>
        </div>
      )}
    </>
  );
}

function PartLink({ slug, part, title, rel }: { slug: string; part: number; title: string; rel: "prev" | "next" }) {
  const next = rel === "next";
  return (
    <Link
      href={partHref(slug, part)}
      rel={rel}
      className={`block border border-line p-5 hover:border-accent ${next ? "sm:text-right" : ""}`}
    >
      <span className="ui text-soft">{next ? "Next part" : "Previous part"}</span>
      <span className="mt-1 block font-display text-xl text-accent">{title}</span>
    </Link>
  );
}
