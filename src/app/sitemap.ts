import type { MetadataRoute } from "next";
import { getArticles, getReviews, getStories, partHref } from "@/data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, lastModified?: string) => ({ url: `${site.url}${path}`, lastModified });
  return [
    ...["", "/reviews", "/stories", "/essays", "/tutoring", "/newsletter", "/disclosure"].map((p) => at(p)),
    ...getReviews().map((r) => at(`/reviews/${r.slug}`, r.date)),
    ...getStories().flatMap((s) => s.chapters.map((_, i) => at(partHref(s.slug, i + 1), s.date))),
    ...getArticles().map((a) => at(`/essays/${a.slug}`, a.date)),
  ];
}
