import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Loader2, ShieldAlert, ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { AlgoSelect } from "@/components/algo-select";
import { FileDrop } from "@/components/file-drop";
import { PageHeader } from "./text";
import { hashFile, type HashAlgorithm } from "@/lib/hash";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "File Integrity Checker — Hash Toolkit" },
      { name: "description", content: "Verify file integrity by comparing a computed hash to an expected value." },
    ],
  }),
  component: VerifyPage,
});

type Result = {
  match: boolean;
  expected: string;
  actual: string;
};

function VerifyPage() {
  const [file, setFile] = useState<File | null>(null);
  const [algo, setAlgo] = useState<HashAlgorithm>("SHA-256");
  const [expected, setExpected] = useState("");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const onExpectedFile = async (f: File | null) => {
    if (!f) return;
    const txt = await f.text();
    // Extract first hex-looking token
    const m = txt.match(/\b[a-fA-F0-9]{32,128}\b/);
    setExpected((m?.[0] ?? txt).trim());
    toast.success("Expected hash loaded");
  };

  const verify = async () => {
    if (!file) return toast.error("Upload a file");
    const exp = expected.trim().toLowerCase();
    if (!exp) return toast.error("Provide the expected hash");

    setLoading(true);
    setProgress(0);
    setResult(null);
    try {
      const actual = (await hashFile(file, algo, setProgress)).toLowerCase();
      const match = actual === exp;
      setResult({ match, expected: exp, actual });
      if (match) toast.success("Integrity verified");
      else toast.error("Hash mismatch detected");
    } catch {
      toast.error("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <PageHeader
        eyebrow="Tool 03"
        title="File Integrity Checker"
        desc="Confirm a file has not been tampered with by comparing its hash against a trusted reference value."
      />

      <div className="glass-card mt-8 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            1. File to verify
          </label>
          <FileDrop file={file} onFile={(f) => { setFile(f); setResult(null); }} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              2. Expected hash
            </label>
            <label className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[var(--neon-blue)] hover:underline">
              <Upload className="h-3 w-3" /> Load from .txt
              <input
                type="file"
                accept=".txt,text/plain"
                className="hidden"
                onChange={(e) => onExpectedFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
          <input
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
            placeholder="Paste expected hash (hex)…"
            className="w-full rounded-lg border border-border bg-[oklch(0.12_0.03_260)]/60 p-3 font-mono text-sm placeholder:text-muted-foreground/60 focus:border-[var(--neon-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--neon-blue)]/20"
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted-foreground">
            3. Algorithm
          </label>
          <AlgoSelect value={algo} onChange={setAlgo} />
        </div>

        <button
          onClick={verify}
          disabled={loading || !file}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
          Verify Integrity
        </button>

        {loading && (
          <div className="h-2 overflow-hidden rounded-full bg-card/60">
            <div
              className="h-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {result && <ResultPanel result={result} algo={algo} />}
      </div>
    </AppShell>
  );
}

function ResultPanel({ result, algo }: { result: Result; algo: string }) {
  const { match, expected, actual } = result;
  return (
    <div
      className={
        "rounded-xl border p-5 animate-fade-in " +
        (match
          ? "border-[var(--neon-green)]/50 bg-[oklch(0.82_0.22_150)]/10 glow-green"
          : "border-destructive/50 bg-destructive/10")
      }
    >
      <div className="flex items-center gap-3">
        {match ? (
          <CheckCircle2 className="h-7 w-7 text-[var(--neon-green)]" />
        ) : (
          <ShieldAlert className="h-7 w-7 text-destructive" />
        )}
        <div>
          <div className="text-lg font-bold">
            {match ? "Integrity Verified" : "File Modified or Hash Mismatch"}
          </div>
          <div className="font-mono text-xs text-muted-foreground">
            {algo} comparison · {match ? "identical digests" : "digests differ"}
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <HashRow label="Expected" value={expected} compare={actual} highlight={!match} />
        <HashRow label="Generated" value={actual} compare={expected} highlight={!match} />
      </div>
    </div>
  );
}

function HashRow({
  label,
  value,
  compare,
  highlight,
}: {
  label: string;
  value: string;
  compare: string;
  highlight: boolean;
}) {
  return (
    <div>
      <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="rounded-lg border border-border bg-[oklch(0.12_0.03_260)]/80 p-3 font-mono text-xs break-all">
        {highlight
          ? value.split("").map((ch, i) => {
              const diff = ch !== compare[i];
              return (
                <span
                  key={i}
                  className={diff ? "bg-destructive/40 text-destructive-foreground" : "text-muted-foreground"}
                >
                  {ch}
                </span>
              );
            })
          : <span className="text-[var(--neon-green)]">{value}</span>}
      </div>
    </div>
  );
}
