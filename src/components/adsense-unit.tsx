"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSenseUnit({ client, slot, className }: { client: string; slot: string; className: string }) {
  const unit = useRef<HTMLModElement>(null);
  const asked = useRef(false);

  useEffect(() => {
    // Ask once for each unit that is visible. Hidden ones (the desktop rail on a phone) stay empty.
    if (asked.current || !unit.current?.offsetWidth) return;
    asked.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // Blocked or not loaded. The frame keeps its size either way.
    }
  }, []);

  return (
    <ins
      ref={unit}
      className={`adsbygoogle ${className}`}
      style={{ display: "inline-block" }}
      data-ad-client={client}
      data-ad-slot={slot}
    />
  );
}
