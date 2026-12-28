"use client";

import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import type { MarginNote } from "@/data/types";
import { type ReaderNote, useNotes } from "@/lib/notes";
import { plain, plural } from "@/lib/text";
import { Inline } from "./inline";

/** Italics, plus a dotted underline beneath any words that a margin note quotes. */
function Passage({ text, quotes }: { text: string; quotes: string[] }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => {
    const quote = quotes.find((q) => part.includes(q));
    let content: ReactNode = part;
    if (quote) {
      const at = part.indexOf(quote);
      content = (
        <>
          {part.slice(0, at)}
          <mark className="quoted">{quote}</mark>
          {part.slice(at + quote.length)}
        </>
      );
    }
    return i % 2 ? <em key={i}>{content}</em> : <Fragment key={i}>{content}</Fragment>;
  });
}

function QuillIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17.5C6 11 10 5 17.5 2.5c0 6-3 10.5-10 11.5M2.5 17.5l5-3.5M7 10.5l3.5 0M9.5 7.5l4 0" />
    </svg>
  );
}

function MarginButton({ count, onOpen, className = "", inline = false }: { count: number; onOpen: () => void; className?: string; inline?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`ui inline-flex items-center gap-1.5 text-accent ${inline ? "ml-1 min-h-8 min-w-8 justify-center px-1.5 align-middle" : "py-1 hover:underline"} ${className}`}
    >
      <QuillIcon />
      {inline ? (
        <>
          {count > 0 && <span aria-hidden="true">{count}</span>}
          <span className="sr-only">{count ? `Read ${plural(count, "margin note")}` : "Add a margin note"}</span>
        </>
      ) : (
        <span>{count ? "Read or add notes" : "Add a note"}</span>
      )}
    </button>
  );
}

interface Target {
  paragraph: number;
  quote?: string;
}

interface ReaderProps {
  /** Which piece the notes belong to, for example "story/the-candle-auction/1". */
  id: string;
  paragraphs: string[];
  marginNotes: MarginNote[];
  /** Something to set between two paragraphs, such as an advertisement. */
  insert?: { after: number; node: ReactNode };
}

export function Reader({ id, paragraphs, marginNotes, insert }: ReaderProps) {
  const { notes: mine, add, remove } = useNotes(id);
  const [target, setTarget] = useState<Target | null>(null);

  function open(paragraph: number) {
    // If the reader has some words of this paragraph selected, the note is about those.
    const selection = window.getSelection();
    const holder = document.getElementById(`p-${paragraph + 1}`);
    const words = selection?.toString().trim() ?? "";
    const inside = words && holder && selection?.anchorNode && holder.contains(selection.anchorNode);
    const quote = inside && plain(paragraphs[paragraph]).includes(words) ? words.slice(0, 200) : undefined;
    setTarget({ paragraph, quote });
  }

  return (
    <div className="prose wrap">
      {paragraphs.map((text, i) => {
        const printed = marginNotes.filter((n) => n.paragraph === i);
        const written = mine.filter((n) => n.paragraph === i);
        const count = printed.length + written.length;
        const quotes = [...printed, ...written].flatMap((n) => (n.quote ? [n.quote] : []));
        return (
          <Fragment key={i}>
            <div className="para">
              <p id={`p-${i + 1}`} className={i === 0 ? "dropcap" : undefined}>
                <Passage text={text} quotes={quotes} />
                <MarginButton inline count={count} onOpen={() => open(i)} className="para-inline" />
              </p>
              <div className="para-margin">
                {[...printed, ...written].slice(0, 2).map((note, k) => (
                  <p
                    key={k}
                    className="mb-2 line-clamp-6 border-l border-accent/50 pl-3 text-[1rem] italic leading-snug text-soft"
                  >
                    <Inline text={note.body} />
                  </p>
                ))}
                <MarginButton count={count} onOpen={() => open(i)} className={count ? "" : "para-add"} />
              </div>
            </div>
            {insert?.after === i && <div className="para">{insert.node}</div>}
          </Fragment>
        );
      })}

      <NotesDrawer
        target={target}
        paragraph={target ? plain(paragraphs[target.paragraph]) : ""}
        printed={target ? marginNotes.filter((n) => n.paragraph === target.paragraph) : []}
        written={target ? mine.filter((n) => n.paragraph === target.paragraph) : []}
        onAdd={add}
        onRemove={remove}
        onClose={() => setTarget(null)}
      />
    </div>
  );
}

function NotesDrawer({
  target,
  paragraph,
  printed,
  written,
  onAdd,
  onRemove,
  onClose,
}: {
  target: Target | null;
  paragraph: string;
  printed: MarginNote[];
  written: ReaderNote[];
  onAdd: (note: Omit<ReaderNote, "id" | "at">) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (target && !dialog.current?.open) dialog.current?.showModal();
  }, [target]);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="notes-drawer"
      aria-labelledby="notes-title"
      onClose={() => {
        setStatus("");
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      {target && (
        <div className="flex h-full flex-col overflow-y-auto p-6 text-[1.125rem] leading-normal">
          <div className="flex items-start justify-between gap-4">
            <h2 id="notes-title" className="text-2xl">
              Margin notes
            </h2>
            <button type="button" onClick={close} className="-mr-2 -mt-1 grid size-11 place-items-center text-accent">
              <span className="sr-only">Close margin notes</span>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>

          <blockquote className="pull mt-4 text-soft">
            {target.quote ? (
              <p>“{target.quote}”</p>
            ) : (
              <p className="line-clamp-3">{paragraph}</p>
            )}
          </blockquote>

          <ul className="mt-6 space-y-5">
            {printed.map((note) => (
              <li key={note.body} className="border-t border-line pt-4">
                <p className="ui text-accent">{note.author}, who wrote this page</p>
                {note.quote && <p className="mt-1 italic text-soft">On “{note.quote}”</p>}
                <p className="mt-1">
                  <Inline text={note.body} />
                </p>
              </li>
            ))}
            {written.map((note) => (
              <li key={note.id} className="border-t border-line pt-4">
                <div className="ui flex justify-between gap-4">
                  <span className="text-accent">{note.name || "You"}</span>
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      onRemove(note.id);
                      setStatus("Note deleted.");
                    }}
                  >
                    Delete
                  </button>
                </div>
                {note.quote && <p className="mt-1 italic text-soft">On “{note.quote}”</p>}
                <p className="mt-1 whitespace-pre-line break-words">{note.body}</p>
              </li>
            ))}
          </ul>

          <form
            className="mt-6 border-t border-line pt-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const body = String(data.get("body") ?? "").trim();
              if (!body) return;
              onAdd({
                paragraph: target.paragraph,
                name: String(data.get("name") ?? "").trim(),
                body,
                quote: target.quote,
              });
              form.reset();
              setStatus("Note saved.");
            }}
          >
            <label htmlFor="note-body" className="ui block">
              Your note
            </label>
            <textarea id="note-body" name="body" required maxLength={600} rows={4} className="field mt-1.5 resize-y" />
            <label htmlFor="note-name" className="ui mt-4 block">
              Your name, if you like
            </label>
            <input id="note-name" name="name" maxLength={40} autoComplete="nickname" className="field mt-1.5" />
            <button type="submit" className="button mt-4 w-full">
              Save note
            </button>
            <p role="status" className="ui mt-3 min-h-6 text-accent">
              {status}
            </p>
            <p className="ui text-soft">
              Your notes stay in this browser, like pencil in your own copy. Other readers don’t see them.
            </p>
          </form>
        </div>
      )}
    </dialog>
  );
}
