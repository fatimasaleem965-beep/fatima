import type { Metadata } from "next";
import Link from "next/link";
import { NewsletterDispatch } from "@/components/newsletter-dispatch";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Dispatches from the Library: new reviews, new chapters and the odd argument, by email.",
  alternates: { canonical: "/newsletter" },
  openGraph: { url: "/newsletter" },
};

export default function NewsletterPage() {
  return (
    <div className="glow">
      <div className="wrap max-w-5xl py-16 lg:py-24">
        <NewsletterDispatch headingLevel="h1" />
        <p className="mx-auto mt-10 max-w-xl text-center text-soft">
          Your address is used for the letters and nothing else, and every one has a link to unsubscribe.{" "}
          <Link href="/disclosure" className="link">
            Read about privacy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
