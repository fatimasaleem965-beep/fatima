/** The ten-digit form of a 978 ISBN, which is how Amazon addresses printed books. */
export function isbn10(isbn13: string): string {
  const digits = isbn13.replace(/\D/g, "");
  if (digits.length !== 13 || !digits.startsWith("978"))
    throw new Error(`"${isbn13}" is not a 978 ISBN-13`);
  const core = digits.slice(3, 12);
  const sum = [...core].reduce((total, d, i) => total + Number(d) * (10 - i), 0);
  const check = (11 - (sum % 11)) % 11;
  return core + (check === 10 ? "X" : check);
}

export function formatIsbn(isbn13: string): string {
  return `${isbn13.slice(0, 3)}-${isbn13.slice(3)}`;
}

export interface RetailerLink {
  name: string;
  href: string;
}

export function retailerLinks(isbn13: string): RetailerLink[] {
  const tag = process.env.NEXT_PUBLIC_AMAZON_TAG;
  const shop = process.env.NEXT_PUBLIC_BOOKSHOP_ID;
  return [
    {
      name: "Bookshop.org",
      href: shop
        ? `https://bookshop.org/a/${encodeURIComponent(shop)}/${isbn13}`
        : `https://bookshop.org/book/${isbn13}`,
    },
    {
      name: "Amazon",
      href: `https://www.amazon.com/dp/${isbn10(isbn13)}${tag ? `?tag=${encodeURIComponent(tag)}` : ""}`,
    },
  ];
}

export function libraryLink(isbn13: string): string {
  return `https://search.worldcat.org/search?q=bn%3A${isbn13}`;
}
