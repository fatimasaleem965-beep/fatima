import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterPage } from "@/components/chapter-page";
import { getStories, getStory } from "@/data";
import { storyMetadata } from "@/lib/story-metadata";

export const dynamicParams = false;

/** part-2 onwards. Part 1 is the story's own page. */
export function generateStaticParams() {
  return getStories().flatMap((story) =>
    story.chapters.slice(1).map((_, i) => ({ slug: story.slug, part: `part-${i + 2}` })),
  );
}

async function find(params: PageProps<"/stories/[slug]/[part]">["params"]) {
  const { slug, part } = await params;
  const story = getStory(slug);
  const number = Number(part.replace("part-", ""));
  return story?.chapters[number - 1] ? { story, number } : null;
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]/[part]">): Promise<Metadata> {
  const found = await find(params);
  return found ? storyMetadata(found.story, found.number) : {};
}

export default async function StoryPartPage({ params }: PageProps<"/stories/[slug]/[part]">) {
  const found = await find(params);
  if (!found) notFound();
  return <ChapterPage story={found.story} part={found.number} />;
}
