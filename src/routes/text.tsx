import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { AlgoSelect } from "@/components/algo-select";
import { HashOutput } from "@/components/hash-output";
import { HashHistoryPanel } from "@/components/hash-history";
import { addHistoryEntry } from "@/lib/history";
import { hashText, type HashAlgorithm } from "@/lib/hash";

export const Route = createFileRoute("/text")({
  head: () => ({
    meta: [
      { title: "Text Hash Generator — Hash Toolkit" },
      { name: "description", content: "Generate MD5, SHA-1, SHA-256, SHA-512 hashes from any text input." },
    ],
  }),
  component: TextHashPage,
});

function TextHashPage() {
  const [text, setText] = useState("");
  const [algo, setAlgo] = useState<HashAlgorithm>("SHA-256");
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text) {
      toast.error("Enter some text to hash");
      return;
    }
    setLoading(true);
    try {
      const h = await hashText(text, algo);
      setHash(h);
      addHistoryEntry({
        kind: "text",
        algo,
        hash: h,
        label: text.length > 60 ? text.slice(0, 60) + "…" : text,
        input: text,
      });
      toast.success(`${algo} hash generated`);
    } catch {
      toast.error("Failed to generate hash");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setText("");
    setHash("");
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Tool 01"
        title="Text Hash Generator"
        desc="Compute cryptographic digests of plain text input across four industry-standard algorithms."
      />

      <div className="glass-card mt-8 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Plaintext input
            </label>
            <span className="font-mono text-xs text-muted-foreground">{text.length} chars</span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type text to hash…"
            rows={8}
            className="w-full resize-y rounded-lg border border-border bg-[oklch(0.12_0.03_260)]/60 p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-[var(--neon-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--neon-blue)]/20"
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Algorithm
          </label>
          <AlgoSelect value={algo} onChange={setAlgo} />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={generate}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate Hash
          </button>
          <button
            onClick={clear}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-destructive/60 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" /> Clear
          </button>
        </div>

        {hash && (
          <div className="pt-2 border-t border-border/40">
            <HashOutput hash={hash} algo={algo} />
          </div>
        )}
      </div>

      <div className="mt-6">
        <HashHistoryPanel
          filter="text"
          limit={5}
          compact
          emptyHint="Generate a text hash to start your history."
        />
      </div>
    </AppShell>
  );
}

export function PageHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <header>
      <div className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-blue)]">
        {eyebrow}
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">{desc}</p>
    </header>
  );
}
