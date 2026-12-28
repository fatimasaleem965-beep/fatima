/** Renders the *emphasis* marks used in the data files as italics. */
export function Inline({ text }: { text: string }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
