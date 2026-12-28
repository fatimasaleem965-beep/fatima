import type { Metadata, Viewport } from "next";
import { Cinzel, EB_Garamond, Spectral } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { adClient, adsEnabled } from "@/lib/ads";
import { site } from "@/lib/site";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spectral",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: book reviews, short stories and tutoring`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.author }],
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#14100d", colorScheme: "dark" };

/** Applies a saved Parchment Reading Mode before the first paint, so pages never flash dark. */
const restoreReadingMode = `try{if(JSON.parse(localStorage.getItem("oeb:reading"))==="parchment")document.documentElement.dataset.reading="parchment"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${garamond.variable} ${spectral.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreReadingMode }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="ui sr-only z-50 bg-brass px-4 py-3 text-ground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to the page
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {adsEnabled && (
          <Script
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`}
          />
        )}
      </body>
    </html>
  );
}
