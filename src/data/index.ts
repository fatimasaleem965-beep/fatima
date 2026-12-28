import { countWords, readingMinutes } from "@/lib/text";
import { articles } from "./articles";
import { reviews } from "./reviews";
import { stories } from "./stories";
import type { Article, ClothCover, Review, ShelfId, Story } from "./types";

/**
 * The only module that pages read content from. To move to a CMS, keep these
 * functions and change what is inside them.
 */

export type PieceKind = "review" | "story" | "essay";

/** One card's worth of any published piece. Safe to pass to client components. */
export interface Piece {
  id: string;
  kind: PieceKind;
  href: string;
  title: string;
  byline: string;
  shelf: ShelfId;
  date: string;
  summary: string;
  minutes: number;
  /** Ids counted together for this piece's vote total. */
  voteIds: string[];
  baseVotes: number;
  rating?: number;
  headline?: string;
  parts?: number;
  cover?: ClothCover;
  art?: { src: string; alt: string };
}

const newestFirst = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export const getReviews = (): Review[] => [...reviews].sort(newestFirst);
export const getStories = (): Story[] => [...stories].sort(newestFirst);
export const getArticles = (): Article[] => [...articles].sort(newestFirst);

export const getReview = (slug: string) => reviews.find((r) => r.slug === slug);
export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const reviewId = (slug: string) => `review/${slug}`;
export const essayId = (slug: string) => `essay/${slug}`;
export const storyId = (slug: string) => `story/${slug}`;
/** Votes and margin notes belong to one part of a story, as they do on Wattpad. */
export const chapterId = (slug: string, part: number) => `story/${slug}/${part}`;

export const partHref = (slug: string, part: number) =>
  part === 1 ? `/stories/${slug}` : `/stories/${slug}/part-${part}`;

export function reviewPiece(r: Review): Piece {
  return {
    id: reviewId(r.slug),
    kind: "review",
    href: `/reviews/${r.slug}`,
    title: r.title,
    byline: r.bookAuthor,
    shelf: r.shelf,
    date: r.date,
    summary: r.summary,
    minutes: readingMinutes(countWords(r.body)),
    voteIds: [reviewId(r.slug)],
    baseVotes: r.votes,
    rating: r.rating,
    headline: r.headline,
    cover: r.cover,
  };
}

export function storyPiece(s: Story): Piece {
  return {
    id: storyId(s.slug),
    kind: "story",
    href: `/stories/${s.slug}`,
    title: s.title,
    byline: "A short story",
    shelf: s.shelf,
    date: s.date,
    summary: s.summary,
    minutes: readingMinutes(countWords(s.chapters.flatMap((c) => c.body))),
    voteIds: s.chapters.map((_, i) => chapterId(s.slug, i + 1)),
    baseVotes: s.chapters.reduce((sum, c) => sum + c.votes, 0),
    parts: s.chapters.length,
    art: s.art,
  };
}

export function articlePiece(a: Article): Piece {
  return {
    id: essayId(a.slug),
    kind: "essay",
    href: `/essays/${a.slug}`,
    title: a.title,
    byline: "An essay",
    shelf: a.shelf,
    date: a.date,
    summary: a.summary,
    minutes: readingMinutes(countWords(a.body)),
    voteIds: [essayId(a.slug)],
    baseVotes: a.votes,
  };
}

export function getPieces(): Piece[] {
  return [
    ...reviews.map(reviewPiece),
    ...stories.map(storyPiece),
    ...articles.map(articlePiece),
  ].sort(newestFirst);
}

export function getPiece(id: string): Piece {
  const piece = getPieces().find((p) => p.id === id);
  if (!piece) throw new Error(`No published piece has the id "${id}"`);
  return piece;
}

/** Every id that may be voted on. The API rejects anything else. */
export function getVoteIds(): string[] {
  return getPieces().flatMap((p) => p.voteIds);
}
