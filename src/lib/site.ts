const trimSlash = (url: string) => url.replace(/\/+$/, "");

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return trimSlash(process.env.NEXT_PUBLIC_SITE_URL);
  // Vercel sets this at build time, so share cards work before a custom domain is added.
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/** Everything about the site's owner that appears in more than one place. */
export const site = {
  name: "Opheliaeatsbooks",
  url: resolveSiteUrl(),
  /** The name that signs reviews, stories and margin notes. */
  author: "Ophelia",
  description:
    "Book reviews, short stories in parts and essays on the classics, Renaissance drama and the modern stage, with one-to-one English literature tutoring.",
  preplyUrl: process.env.NEXT_PUBLIC_PREPLY_URL || "https://preply.com/",
} as const;

export const nav = [
  { href: "/reviews", label: "Reviews" },
  { href: "/stories", label: "Stories" },
  { href: "/essays", label: "Essays" },
  { href: "/tutoring", label: "Tutoring" },
  { href: "/newsletter", label: "Newsletter" },
] as const;
