export type AdVariant = "banner" | "sidebar" | "in-article";

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";

/** Written out in full so that Next.js can fill the values in at build time. */
const slots: Record<AdVariant, string> = {
  banner: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BANNER || "",
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR || "",
  "in-article": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE || "",
};

export const adClient = client;
export const adSlotId = (variant: AdVariant) => (client ? slots[variant] : "");
export const adsEnabled = Boolean(client && Object.values(slots).some(Boolean));
export const showAdPlaceholders =
  process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS === "true";
