"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * Small typed wrapper over localStorage. Components using the same key stay in
 * step, other tabs are picked up, and private modes that refuse storage fall
 * back to memory for the length of the visit.
 */

const PREFIX = "oeb:";
const memory = new Map<string, string>();
const listeners = new Map<string, Set<() => void>>();

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(PREFIX + key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function writeRaw(key: string, raw: string) {
  try {
    window.localStorage.setItem(PREFIX + key, raw);
    memory.delete(key);
  } catch {
    memory.set(key, raw);
  }
  listeners.get(key)?.forEach((notify) => notify());
}

function parse<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function readStored<T>(key: string, fallback: T): T {
  return parse(readRaw(key), fallback);
}

export function writeStored<T>(key: string, value: T) {
  writeRaw(key, JSON.stringify(value));
}

function subscribeTo(key: string, notify: () => void) {
  const set = listeners.get(key) ?? new Set();
  listeners.set(key, set);
  set.add(notify);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PREFIX + key || e.key === null) notify();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

/** `fallback` must be a stable value (a constant defined outside the component). */
export function useStored<T>(key: string, fallback: T) {
  const subscribe = useCallback((notify: () => void) => subscribeTo(key, notify), [key]);
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );
  const value = useMemo(() => parse(raw, fallback), [raw, fallback]);
  const update = useCallback(
    (next: (current: T) => T) => writeStored(key, next(readStored(key, fallback))),
    [key, fallback],
  );
  return [value, update] as const;
}
