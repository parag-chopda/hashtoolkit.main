import { useEffect, useState, useCallback } from "react";
import type { HashAlgorithm } from "./hash";

export type HashHistoryEntry = {
  id: string;
  kind: "text" | "file";
  algo: HashAlgorithm;
  hash: string;
  /** Preview of input (truncated text) or file name. */
  label: string;
  /** Full text input — only stored for "text" kind (capped). */
  input?: string;
  /** File size in bytes — only for "file" kind. */
  size?: number;
  createdAt: number;
};

const KEY = "hash-toolkit:history:v1";
const MAX = 50;
const MAX_INPUT_CHARS = 2000;

type Listener = (entries: HashHistoryEntry[]) => void;
const listeners = new Set<Listener>();

function read(): HashHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? (arr as HashHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function write(entries: HashHistoryEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(entries));
  } catch {
    /* quota errors are non-fatal */
  }
  listeners.forEach((l) => l(entries));
}

export function addHistoryEntry(entry: Omit<HashHistoryEntry, "id" | "createdAt">) {
  const current = read();
  // Dedupe: same kind + algo + hash collapses to a single (most recent) entry.
  const filtered = current.filter(
    (e) => !(e.kind === entry.kind && e.algo === entry.algo && e.hash === entry.hash)
  );
  const next: HashHistoryEntry = {
    ...entry,
    input: entry.input ? entry.input.slice(0, MAX_INPUT_CHARS) : undefined,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  const merged = [next, ...filtered].slice(0, MAX);
  write(merged);
  return next;
}

export function removeHistoryEntry(id: string) {
  write(read().filter((e) => e.id !== id));
}

export function clearHistory() {
  write([]);
}

export function useHashHistory() {
  const [entries, setEntries] = useState<HashHistoryEntry[]>([]);

  useEffect(() => {
    setEntries(read());
    const listener: Listener = (e) => setEntries(e);
    listeners.add(listener);
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === KEY) setEntries(read());
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const add = useCallback(
    (entry: Omit<HashHistoryEntry, "id" | "createdAt">) => addHistoryEntry(entry),
    []
  );
  const remove = useCallback((id: string) => removeHistoryEntry(id), []);
  const clear = useCallback(() => clearHistory(), []);

  return { entries, add, remove, clear };
}
