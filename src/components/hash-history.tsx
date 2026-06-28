import { Link } from "@tanstack/react-router";
import { Check, Copy, FileDigit, FileText, History, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useHashHistory, type HashHistoryEntry } from "@/lib/history";
import { formatBytes } from "@/lib/hash";

function timeAgo(ts: number): string {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export function HashHistoryPanel({
  filter,
  emptyHint,
  limit,
  compact = false,
}: {
  filter?: "text" | "file";
  emptyHint?: string;
  limit?: number;
  compact?: boolean;
}) {
  const { entries, remove, clear } = useHashHistory();
  const list = (filter ? entries.filter((e) => e.kind === filter) : entries).slice(
    0,
    limit ?? Infinity
  );

  return (
    <section
      className={
        "glass-card rounded-2xl " +
        (compact ? "p-5" : "p-6 sm:p-8") +
        " space-y-4"
      }
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-[oklch(0.2_0.05_240)]/60 text-[var(--neon-blue)]">
            <History className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Hash History</h3>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              stored locally · {entries.length} entries
            </p>
          </div>
        </div>
        {entries.length > 0 && (
          <button
            onClick={() => {
              clear();
              toast.success("History cleared");
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/60 px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </header>

      {list.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border/60 bg-card/30 p-6 text-center font-mono text-xs text-muted-foreground">
          {emptyHint ?? "No hashes yet. Generated hashes will appear here."}
        </div>
      ) : (
        <ul className="space-y-2">
          {list.map((e) => (
            <HistoryRow key={e.id} entry={e} onRemove={() => remove(e.id)} />
          ))}
        </ul>
      )}

      {limit && entries.length > limit && (
        <div className="pt-2 text-center">
          <Link
            to="/history"
            className="font-mono text-xs text-[var(--neon-blue)] hover:underline"
          >
            View all {entries.length} entries →
          </Link>
        </div>
      )}
    </section>
  );
}

function HistoryRow({ entry, onRemove }: { entry: HashHistoryEntry; onRemove: () => void }) {
  const [copied, setCopied] = useState(false);
  const Icon = entry.kind === "file" ? FileDigit : FileText;

  const copy = async () => {
    await navigator.clipboard.writeText(entry.hash);
    setCopied(true);
    toast.success("Hash copied");
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <li className="group rounded-lg border border-border/60 bg-[oklch(0.12_0.03_260)]/60 p-3 transition-colors hover:border-[var(--neon-blue)]/40">
      <div className="flex items-start gap-3">
        <div
          className={
            "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md " +
            (entry.kind === "file"
              ? "bg-[oklch(0.82_0.22_150)]/15 text-[var(--neon-green)]"
              : "bg-[oklch(0.72_0.18_230)]/15 text-[var(--neon-blue)]")
          }
        >
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-medium" title={entry.label}>
              {entry.label || "(empty)"}
            </span>
            <span className="rounded border border-border bg-card/60 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {entry.algo}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {timeAgo(entry.createdAt)}
              {entry.size !== undefined && ` · ${formatBytes(entry.size)}`}
            </span>
          </div>
          <div className="mt-1.5 truncate font-mono text-xs text-[var(--neon-green)]" title={entry.hash}>
            {entry.hash}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={copy}
            title="Copy hash"
            className="rounded-md border border-border bg-card/60 p-1.5 text-muted-foreground transition-colors hover:border-[var(--neon-blue)]/60 hover:text-[var(--neon-blue)]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={onRemove}
            title="Remove"
            className="rounded-md border border-border bg-card/60 p-1.5 text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </li>
  );
}
