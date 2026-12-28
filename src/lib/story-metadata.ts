import type { Metadata } from "next";
import { partHref } from "@/data";
import type { Story } from "@/data/types";
import { site } from "./site";

export function storyMetadata(story: Story, part: number): Metadata {
  const url = partHref(story.slug, part);
  const title = part > 1 ? `${story.title}, part ${part}: ${story.chapters[part - 1].title}` : story.title;
  return {
    title,
    description: story.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: story.summary,
      publishedTime: story.date,
      authors: [site.author],
    },
  };
}
