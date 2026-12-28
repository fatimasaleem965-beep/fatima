import type { ReactNode } from "react";
import { type AdVariant, adClient, adSlotId, showAdPlaceholders } from "@/lib/ads";
import { AdSenseUnit } from "./adsense-unit";

/** Exact sizes, held open before anything loads, so the page never jumps. */
const SIZES: Record<AdVariant, string> = {
  banner: "h-[100px] w-[300px] md:h-[90px] md:w-[728px] max-w-full",
  sidebar: "h-[600px] w-[300px] max-w-full",
  "in-article": "h-[250px] w-[300px] max-w-full",
};

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 18 18" className={`bookplate-corner ${className}`} aria-hidden="true">
      <path
        d="M1 17V9a8 8 0 0 1 8-8h8M5 17v-6a6 6 0 0 1 6-6h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="5" cy="5" r="1.6" fill="currentColor" />
    </svg>
  );
}

interface AdSlotProps {
  variant: AdVariant;
  /** Pass your own content for a sponsor you have dealt with directly. */
  children?: ReactNode;
  className?: string;
}

/**
 * An advertisement in a bookplate frame.
 *
 *   sponsor passed as children  -> labelled "Sponsored"
 *   AdSense set up in env       -> labelled "Advertisement", loads the unit
 *   development or preview flag -> an empty frame of the same size
 *   otherwise                   -> nothing at all
 */
export function AdSlot({ variant, children, className = "" }: AdSlotProps) {
  const slot = adSlotId(variant);
  if (!children && !slot && !showAdPlaceholders) return null;

  return (
    <aside
      aria-label={children ? "Sponsored" : "Advertisement"}
      className={`bookplate mx-auto w-fit max-w-full ${className}`}
    >
      <Corner className="left-0 top-0" />
      <Corner className="right-0 top-0 rotate-90" />
      <Corner className="bottom-0 right-0 rotate-180" />
      <Corner className="bottom-0 left-0 -rotate-90" />
      <div className="bookplate-inner">
        <p className="ui mb-2 text-center text-[0.8125rem] text-stone">
          {children ? "Sponsored" : "Advertisement"}
        </p>
        <div className={`${SIZES[variant]} overflow-hidden`}>
          {children ??
            (slot ? (
              <AdSenseUnit client={adClient} slot={slot} className={SIZES[variant]} />
            ) : (
              <div className="grid size-full place-items-center bg-ground/50 text-center italic text-stone">
                This space is kept for a sponsor
              </div>
            ))}
        </div>
      </div>
    </aside>
  );
}
