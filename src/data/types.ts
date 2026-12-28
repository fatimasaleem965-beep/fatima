/**
 * The shape of everything published on the site.
 *
 * Pages and components only ever read these types through `src/data/index.ts`,
 * so moving to MDX, Sanity or Supabase means rewriting that one file.
 */

export type ShelfId = "classics" | "modern-drama" | "renaissance" | "short-fiction" | "essays";

export type FlowerId = "rosemary" | "rue" | "columbine" | "daisy" | "pansy";

export interface Shelf {
  id: ShelfId;
  name: string;
  /** Each shelf takes one of the flowers Ophelia hands out in Hamlet, act 4, scene 5. */
  flower: FlowerId;
  motto: string;
  description: string;
}

/** A note printed in the margin beside one paragraph. `paragraph` counts from 0. */
export interface MarginNote {
  paragraph: number;
  author: string;
  body: string;
  quote?: string;
}

interface Published {
  slug: string;
  title: string;
  shelf: ShelfId;
  /** ISO date, for example 2026-12-21. */
  date: string;
  /** One or two sentences, used on cards, in search results and on share cards. */
  summary: string;
}

export type MotifId = "willow" | "lattice" | "apricots" | "frame" | "door" | "lantern";

export interface ClothCover {
  /** Cloth colour of the binding. */
  cloth: string;
  /** Colour of the stamped lettering and drawing. */
  foil: string;
  motif: MotifId;
}

export interface Edition {
  isbn13: string;
  publisher: string;
  series?: string;
  editor?: string;
  translator?: string;
  year: number;
  pages: number;
  format: string;
  /** Why this edition and not another. */
  why: string;
}

export interface CriticNote {
  heading: string;
  text: string;
}

export interface Review extends Published {
  /** `title` is the book's title. This is the headline of the review. */
  headline: string;
  bookAuthor: string;
  firstPublished: string;
  /** 0 to 5. Halves are allowed and show as a low flame. */
  rating: number;
  cover: ClothCover;
  /** A line from the book, set above the review. */
  epigraph?: { text: string; source: string };
  /** Paragraphs. Wrap words in *asterisks* for italics. */
  body: string[];
  criticNotes: CriticNote[];
  marginNotes: MarginNote[];
  edition: Edition;
  /** Votes carried over from elsewhere. Leave at 0 for a new piece. */
  votes: number;
}

export interface Chapter {
  title: string;
  body: string[];
  marginNotes: MarginNote[];
  /** Votes carried over from elsewhere, such as a Wattpad original. */
  votes: number;
}

export interface Story extends Published {
  art: { src: string; alt: string };
  chapters: Chapter[];
}

export interface Article extends Published {
  body: string[];
  marginNotes: MarginNote[];
  votes: number;
  /** Shown as a writing sample on the tutoring page. */
  writingSample: boolean;
}
