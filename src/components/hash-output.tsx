import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function HashOutput({
  hash,
  algo,
  filename,
}: {
  hash: string;
  algo: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    toast.success("Hash copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const blob = new Blob([`${algo}\n${hash}\n`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(filename ?? "hash").replace(/\.[^.]+$/, "")}.${algo.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Hash downloaded");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-green)] glow-green" />
          {algo} digest · {hash.length} chars
        </div>
        <div className="flex gap-2">
          <button
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/60 px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--neon-blue)]/60 hover:text-[var(--neon-blue)]"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
          {filename !== undefined && (
            <button
              onClick={download}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/60 px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--neon-green)]/60 hover:text-[var(--neon-green)]"
            >
              <Download className="h-3.5 w-3.5" />
              .txt
            </button>
          )}
        </div>
      </div>
      <div className="rounded-lg border border-[oklch(0.72_0.18_230)]/30 bg-[oklch(0.12_0.03_260)]/80 p-4 font-mono text-sm break-all text-[var(--neon-green)] animate-fade-in">
        {hash}
      </div>
    </div>
  );
}
