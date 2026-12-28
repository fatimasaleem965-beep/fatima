import type { Shelf, ShelfId } from "./types";

export const shelves: readonly Shelf[] = [
  {
    id: "classics",
    name: "Classics",
    flower: "rosemary",
    motto: "Rosemary, for remembrance.",
    description: "The novels everyone means to read, and what they are like once you do.",
  },
  {
    id: "modern-drama",
    name: "Modern Drama",
    flower: "rue",
    motto: "Rue, to be worn with a difference.",
    description: "Ibsen and after: living rooms, bad marriages and doors.",
  },
  {
    id: "renaissance",
    name: "Renaissance",
    flower: "columbine",
    motto: "Columbines, for the court.",
    description: "Shakespeare, Webster and the rest of the crowded, bloody, brilliant stage.",
  },
  {
    id: "short-fiction",
    name: "Short Fiction",
    flower: "daisy",
    motto: "A daisy, and no explanation given.",
    description: "Original stories, published in parts.",
  },
  {
    id: "essays",
    name: "Essays",
    flower: "pansy",
    motto: "Pansies, for thoughts.",
    description: "Arguments with books, and advice on reading them.",
  },
];

export function getShelf(id: ShelfId): Shelf {
  const shelf = shelves.find((s) => s.id === id);
  if (!shelf) throw new Error(`Unknown shelf: ${id}`);
  return shelf;
}

/** Hand-picked shelves for the home page. Items are `kind/slug`. */
export const curatedShelves: readonly { title: string; note: string; items: string[] }[] = [
  {
    title: "Plays to read aloud",
    note: "Do the voices. Nobody is listening.",
    items: ["review/hamlet", "review/the-duchess-of-malfi", "review/a-dolls-house", "review/a-streetcar-named-desire"],
  },
  {
    title: "Houses with something wrong with them",
    note: "Draughts, portraits, locked drawers.",
    items: ["review/wuthering-heights", "review/the-picture-of-dorian-gray", "review/a-dolls-house", "story/the-prompter"],
  },
  {
    title: "Finished before the candle is",
    note: "Five minutes each, or a little less.",
    items: ["story/the-candle-auction", "story/the-second-hand", "essay/some-books-are-to-be-chewed", "essay/wear-your-rue"],
  },
];
