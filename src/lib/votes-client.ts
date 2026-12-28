"use client";

import { useSyncExternalStore } from "react";
import { readStored, useStored, writeStored } from "./storage";

/**
 * Votes are remembered in the reader's browser straight away. If a database is
 * connected (see /api/votes) the shared totals are loaded and updated as well.
 */

type Counts = Record<string, number>;

const NONE: string[] = [];
let shared: { live: boolean; counts: Counts } = { live: false, counts: {} };
const OFFLINE = shared;
let requested = false;
const listeners = new Set<() => void>();

function setShared(next: typeof shared) {
  shared = next;
  listeners.forEach((l) => l());
}

async function load() {
  try {
    const res = await fetch("/api/votes");
    if (!res.ok) return;
    const data = (await res.json()) as { live: boolean; counts: Counts };
    if (data.live) setShared({ live: true, counts: data.counts });
  } catch {
    // Offline. The reader's own vote still shows.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!requested) {
    requested = true;
    void load();
  }
  return () => {
    listeners.delete(listener);
  };
}

function visitorId(): string {
  let id = readStored<string>("visitor", "");
  if (!id) {
    id = crypto.randomUUID();
    writeStored("visitor", id);
  }
  return id;
}

export function useVotes(ids: readonly string[], base: number) {
  const { counts, live } = useSyncExternalStore(
    subscribe,
    () => shared,
    () => OFFLINE,
  );
  const [mine, setMine] = useStored<string[]>("votes", NONE);

  const total = ids.reduce(
    (sum, id) => sum + Math.max(live ? (counts[id] ?? 0) : 0, mine.includes(id) ? 1 : 0),
    base,
  );

  async function toggle(id: string) {
    const voted = !mine.includes(id);
    setMine((list) => (voted ? [...list.filter((v) => v !== id), id] : list.filter((v) => v !== id)));
    if (!shared.live) return;

    const before = shared.counts[id] ?? 0;
    const setCount = (n: number) =>
      setShared({ live: true, counts: { ...shared.counts, [id]: Math.max(0, n) } });
    setCount(before + (voted ? 1 : -1));
    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, voted, visitor: visitorId() }),
      });
      if (!res.ok) throw new Error();
      setCount(((await res.json()) as { count: number }).count);
    } catch {
      setCount(before);
    }
  }

  return { total, voted: (id: string) => mine.includes(id), toggle };
}
