import type { ReactNode } from "react";
import type { Edition } from "@/data/types";
import { formatIsbn, libraryLink, retailerLinks } from "@/lib/affiliates";

const REL = "nofollow sponsored noopener noreferrer";

export function AffiliateBookCard({
  title,
  author,
  edition,
  cover,
}: {
  title: string;
  author: string;
  edition: Edition;
  cover?: ReactNode;
}) {
  const details: [string, string][] = [
    ["Publisher", edition.series ? `${edition.publisher}, ${edition.series}` : edition.publisher],
    ...(edition.translator ? [["Translator", edition.translator] as [string, string]] : []),
    ...(edition.editor ? [["Editor", edition.editor] as [string, string]] : []),
    ["Format", `${edition.format}, ${edition.pages} pages, ${edition.year}`],
    ["ISBN", formatIsbn(edition.isbn13)],
  ];

  return (
    <section aria-labelledby="acquire" className="ruled bg-panel p-7 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 id="acquire" className="text-2xl sm:text-3xl">
          Acquire this edition
        </h2>
        <span className="ui border border-brass/60 px-3 py-1 text-brass">Affiliate links</span>
      </div>
      <p className="ui mt-3 max-w-2xl text-soft">
        If you buy through these links, this site may earn a small commission. You pay the same price,
        and it never changes a rating.
      </p>

      <div className="mt-8 grid gap-8 sm:grid-cols-[9rem_1fr]">
        {cover && <div className="hidden sm:block">{cover}</div>}
        <div>
          <p className="text-xl">
            <cite>{title}</cite> by {author}
          </p>
          <p className="mt-2 text-lg text-soft">{edition.why}</p>
          <dl className="ui mt-5 grid gap-x-6 gap-y-1.5 sm:grid-cols-[auto_1fr]">
            {details.map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="text-soft">{term}</dt>
                <dd className="max-sm:mb-2">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {retailerLinks(edition.isbn13).map(({ name, href }, i) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel={REL}
                className={i === 0 ? "button button-gold" : "button button-quiet"}
              >
                Buy at {name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <a
              href={libraryLink(edition.isbn13)}
              target="_blank"
              rel="noopener noreferrer"
              className="link ui px-2 py-2"
            >
              Or borrow it from a library
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
