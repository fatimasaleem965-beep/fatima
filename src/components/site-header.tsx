"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { LogoMark } from "./logo-mark";

export function SiteHeader() {
  const pathname = usePathname();
  /** The path the menu was opened on. Moving to another page closes it by itself. */
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const isHome = pathname === "/";

  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-30 bg-linear-to-b from-ground/90 to-transparent"
          : "relative z-30 border-b border-line bg-ground"
      }
      onKeyDown={(e) => e.key === "Escape" && setOpenOn(null)}
    >
      <div className="wrap flex items-center justify-between gap-6 py-4 lg:py-5">
        <Link href="/" className="flex items-center gap-3 text-brass">
          <LogoMark className="h-9 w-auto shrink-0" />
          <span>
            <span className="wordmark block text-[1.2rem] leading-tight sm:text-[1.5rem]">{site.name}</span>
            <span className="hidden font-prose text-[0.95rem] italic leading-tight text-stone sm:block">
              Reviews, stories and margin notes
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="ui hidden items-center gap-8 lg:flex">
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={current(href)} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="grid size-12 shrink-0 place-items-center border border-line text-brass lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Close the menu" : "Open the menu"}</span>
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            <path
              d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-y border-line bg-panel shadow-2xl lg:hidden"
        >
          <ul className="wrap divide-y divide-line py-2">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current(href)}
                  onClick={() => setOpenOn(null)}
                  className="block py-3.5 font-display text-xl text-bone aria-[current=page]:text-brass"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
