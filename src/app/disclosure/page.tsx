import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How the site is paid for",
  description: "Affiliate links, advertising, and what this site remembers about you.",
  alternates: { canonical: "/disclosure" },
  openGraph: { url: "/disclosure" },
};

const sections = [
  {
    title: "Links to bookshops",
    text: [
      "Under most reviews there is a box headed “Acquire this edition”. Its bookshop links are affiliate links. If you buy something after following one, the shop may pay this site a small commission. The price you pay is the same.",
      "As an Amazon Associate, this site earns from qualifying purchases.",
      "Ratings are decided before any link is added, and no shop or publisher sees a review first.",
    ],
  },
  {
    title: "Advertisements",
    text: [
      "Advertisements sit in a bookplate frame and are always marked “Advertisement” or “Sponsored”. Some are supplied by Google AdSense, which may use cookies to choose what to show and to count how often it is seen. You can change how Google personalises advertisements in your Google account.",
    ],
  },
  {
    title: "What is kept in your browser",
    text: [
      "Your margin notes, your candle ratings, your votes and your choice of parchment or candlelight are saved in your own browser. Clearing its data for this site removes them.",
      "When shared vote counts are switched on, a vote is sent along with a random number that stands for your browser. It is not linked to your name or email address.",
    ],
  },
  {
    title: "The newsletter",
    text: [
      "If you sign up, your email address goes to the service that sends the letters, and is used only for that. Every letter has a link to unsubscribe.",
    ],
  },
];

export default function DisclosurePage() {
  return (
    <div className="glow">
      <div className="wrap py-14 lg:py-20">
        <PageHeading title="How the site is paid for">
          {site.name} is free to read. This is what keeps the candles lit, and what the site remembers about you.
        </PageHeading>
        <div className="mt-14 max-w-3xl space-y-12">
          {sections.map(({ title, text }) => (
            <section key={title}>
              <h2 className="text-2xl">{title}</h2>
              {text.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-xl leading-relaxed text-bone/90">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
