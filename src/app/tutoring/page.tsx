import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Flower } from "@/components/flower";
import { JsonLd } from "@/components/json-ld";
import { articlePiece, getArticles } from "@/data";
import type { FlowerId } from "@/data/types";
import { site } from "@/lib/site";
import { plural } from "@/lib/text";

export const metadata: Metadata = {
  title: "English literature tutoring",
  description:
    "One-to-one English literature lessons online, with an English Literature graduate. Book through Preply.",
  alternates: { canonical: "/tutoring" },
  openGraph: { url: "/tutoring" },
};

/** Check these against the Preply profile before going live, so that both say the same thing. */
const credentials = [
  { term: "Degree", detail: "English Literature" },
  { term: "Teaching", detail: "One year’s experience" },
  { term: "Writing", detail: "Articles, reviews and short fiction" },
  { term: "Lessons", detail: "Online and one to one, through Preply" },
];

const philosophy: { flower: FlowerId; title: string; text: string }[] = [
  {
    flower: "rosemary",
    title: "Start with what you noticed",
    text: "Nobody arrives with nothing to say. We begin with the line that bored you, or annoyed you, or that you read twice, and work outwards from there. The terminology can wait until you need it.",
  },
  {
    flower: "pansy",
    title: "Read it aloud",
    text: "Plays were written for voices, and so were most good sentences. A speech that looks like a wall on the page often comes apart the first time you say it at an ordinary speed.",
  },
  {
    flower: "columbine",
    title: "Argue, then write",
    text: "An essay is one side of a conversation. We have the conversation first. By the time you sit down to write, you know what you think and who disagrees with you.",
  },
];

const lessons = [
  "Reading Shakespeare and his contemporaries",
  "Novels and plays set for class",
  "Planning and structuring an essay",
  "Close reading, line by line",
  "Creative and article writing",
  "Conversation practice through books",
];

function BookLesson({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.preplyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`button button-gold min-h-14 px-8 text-lg ${className}`}
    >
      Book a lesson on Preply<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function TutoringPage() {
  const samples = getArticles().filter((a) => a.writingSample);

  return (
    <>
      <JsonLd
        data={{
          "@type": "Service",
          name: "English literature tutoring",
          serviceType: "Tutoring",
          url: `${site.url}/tutoring`,
          provider: { "@type": "Person", name: site.author, jobTitle: "English literature tutor" },
          availableChannel: { "@type": "ServiceChannel", serviceUrl: site.preplyUrl },
        }}
      />

      <section className="glow">
        <div className="wrap grid items-center gap-12 py-14 lg:grid-cols-[1fr_26rem] lg:gap-20 lg:py-24">
          <div>
            <h1 className="text-[clamp(2.4rem,1.3rem+4vw,4.75rem)]">Read it with someone who loves it</h1>
            <p className="mt-6 max-w-xl text-2xl leading-relaxed text-bone/90">
              I teach English literature one to one: the plays, the novels, the poems, and the essay that is
              due on Friday.
            </p>
            <BookLesson className="mt-9" />
            <p className="ui mt-4 text-soft">Times and prices are on my Preply profile.</p>
          </div>
          <div className="ruled mx-auto w-full max-w-sm p-3">
            <Image
              src="/art/second-hand.webp"
              alt="An oil painting of an open book with a red pencil across the page, lit by a candle."
              width={840}
              height={1120}
              sizes="(min-width: 64rem) 400px, 90vw"
              preload
              className="w-full"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="credentials" className="border-y border-line bg-panel">
        <h2 id="credentials" className="sr-only">
          Experience
        </h2>
        <dl className="wrap grid gap-x-10 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map(({ term, detail }) => (
            <div key={term}>
              <dt className="italic text-brass">{term}</dt>
              <dd className="mt-1 text-xl leading-snug">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="text-[clamp(2rem,1.4rem+2vw,3.2rem)]">How I teach</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {philosophy.map(({ flower, title, text }) => (
            <div key={title}>
              <Flower id={flower} className="h-28 w-auto text-brass" />
              <h3 className="mt-6 text-2xl">{title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sheet">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <h2 className="text-[clamp(2rem,1.4rem+2vw,3.2rem)]">What we can work on</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line text-xl">
              {lessons.map((lesson) => (
                <li key={lesson} className="py-3.5">
                  {lesson}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[clamp(2rem,1.4rem+2vw,3.2rem)]">Writing samples</h2>
            <ul className="mt-8 space-y-8">
              {samples.map((article) => (
                <li key={article.slug}>
                  <h3 className="text-xl">
                    <Link href={`/essays/${article.slug}`} className="link">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-lg">{article.summary}</p>
                  <p className="ui mt-1 text-soft">{plural(articlePiece(article).minutes, "minute")} to read</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="glow">
        <div className="wrap py-24 text-center">
          <h2 className="text-[clamp(2rem,1.4rem+2.4vw,3.6rem)]">Bring the book you’re stuck on</h2>
          <p className="mx-auto mt-5 max-w-xl text-xl text-soft">
            Choose a time on Preply and tell me what you’re reading. We’ll start there.
          </p>
          <BookLesson className="mt-9" />
        </div>
      </section>
    </>
  );
}
