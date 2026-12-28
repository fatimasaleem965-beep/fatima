"use client";

import { useStored } from "./storage";

export interface ReaderNote {
  id: string;
  paragraph: number;
  name: string;
  body: string;
  quote?: string;
  at: string;
}

type NoteBook = Record<string, ReaderNote[]>;

const EMPTY: NoteBook = {};
const NO_NOTES: ReaderNote[] = [];

/** A reader's own margin notes for one piece, kept in their browser. */
export function useNotes(pieceId: string) {
  const [book, update] = useStored<NoteBook>("notes", EMPTY);
  return {
    notes: book[pieceId] ?? NO_NOTES,
    add: (note: Omit<ReaderNote, "id" | "at">) =>
      update((b) => ({
        ...b,
        [pieceId]: [
          ...(b[pieceId] ?? []),
          { ...note, id: crypto.randomUUID(), at: new Date().toISOString() },
        ],
      })),
    remove: (id: string) =>
      update((b) => ({ ...b, [pieceId]: (b[pieceId] ?? []).filter((n) => n.id !== id) })),
  };
}
