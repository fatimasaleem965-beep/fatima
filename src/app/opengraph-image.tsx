import { shareCard, shareCardSize } from "@/lib/share-card";

export const size = shareCardSize;
export const contentType = "image/png";
export const alt = "Opheliaeatsbooks: a candle, old books and pansies, painted in oils";

export default function Image() {
  return shareCard({
    title: "Classics, tragedies and short stories",
    line: "Reviews by candlelight, with notes in the margins",
  });
}
