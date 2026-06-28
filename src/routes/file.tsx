import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { AlgoSelect } from "@/components/algo-select";
import { HashOutput } from "@/components/hash-output";
import { FileDrop } from "@/components/file-drop";
import { HashHistoryPanel } from "@/components/hash-history";
import { addHistoryEntry } from "@/lib/history";
import { PageHeader } from "./text";
import { hashFile, type HashAlgorithm } from "@/lib/hash";

export const Route = createFileRoute("/file")({
  head: () => ({
    meta: [
      { title: "File Hash Generator — Hash Toolkit" },
      { name: "description", content: "Drag & drop any file to compute MD5, SHA-1, SHA-256, or SHA-512 fingerprints." },
    ],
  }),
  component: FileHashPage,
});

function FileHashPage() {
  const [file, setFile] = useState<File | null>(null);
  const [algo, setAlgo] = useState<HashAlgorithm>("SHA-256");
  const [hash, setHash] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!file) {
      toast.error("Select a file first");
      return;
    }
    setLoading(true);
    setProgress(0);
    setHash("");
    try {
      const h = await hashFile(file, algo, setProgress);
      setHash(h);
      addHistoryEntry({
        kind: "file",
        algo,
        hash: h,
        label: file.name,
        size: file.size,
      });
      toast.success(`${algo} fingerprint generated`);
    } catch {
      toast.error("Failed to hash file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Tool 02"
        title="File Hash Generator"
        desc="Drop a file to compute its cryptographic fingerprint. Processed in streaming 2 MB chunks for large files."
      />

      <div className="glass-card mt-8 rounded-2xl p-6 sm:p-8 space-y-6">
        <FileDrop file={file} onFile={(f) => { setFile(f); setHash(""); setProgress(0); }} />

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Algorithm
          </label>
          <AlgoSelect value={algo} onChange={setAlgo} />
        </div>

        <button
          onClick={generate}
          disabled={loading || !file}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          Generate Hash
        </button>

        {loading && (
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs text-muted-foreground">
              <span>Hashing…</span>
              <span>{progress.toFixed(0)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-card/60">
              <div
                className="h-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {hash && (
          <div className="pt-2 border-t border-border/40">
            <HashOutput hash={hash} algo={algo} filename={file?.name} />
          </div>
        )}
      </div>

      <div className="mt-6">
        <HashHistoryPanel
          filter="file"
          limit={5}
          compact
          emptyHint="Hash a file to start your history."
        />
      </div>
    </AppShell>
  );
}
