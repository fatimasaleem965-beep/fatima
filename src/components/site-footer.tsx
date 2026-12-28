import Link from "next/link";
import { nav, site } from "@/lib/site";
import { LogoMark } from "./logo-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ground">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-xl">
          <p className="flex items-center gap-3 text-brass">
            <LogoMark className="h-7 w-auto" />
            <span className="wordmark text-lg">{site.name}</span>
          </p>
          <p className="mt-4 text-soft">
            Some pages carry advertisements, and links to bookshops may earn a small commission at no
            cost to you. Neither has any say in how many candles a book gets.{" "}
            <Link href="/disclosure" className="link">
              Read how the site is paid for
            </Link>
            .
          </p>
        </div>
        <nav aria-label="Footer" className="ui flex flex-wrap gap-x-7 gap-y-3">
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
