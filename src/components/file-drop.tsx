import { File as FileIcon, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { formatBytes } from "@/lib/hash";

export function FileDrop({
  file,
  onFile,
  label = "Drop a file here or click to browse",
  accept,
}: {
  file: File | null;
  onFile: (f: File | null) => void;
  label?: string;
  accept?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const f = e.dataTransfer.files?.[0];
      if (f) onFile(f);
    },
    [onFile]
  );

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[oklch(0.72_0.18_230)]/15 text-[var(--neon-blue)]">
          <FileIcon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{file.name}</div>
          <div className="font-mono text-xs text-muted-foreground">
            {formatBytes(file.size)} · {file.type || "unknown/type"}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onFile(null)}
          className="shrink-0 rounded-md border border-border bg-card/60 p-2 text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive"
          aria-label="Remove file"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={
        "flex w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 text-center transition-all " +
        (dragging
          ? "border-[var(--neon-blue)] bg-[oklch(0.72_0.18_230)]/10 glow-blue"
          : "border-border bg-card/30 hover:border-[var(--neon-blue)]/60 hover:bg-card/50")
      }
    >
      <div className="grid h-12 w-12 place-items-center rounded-full bg-[oklch(0.72_0.18_230)]/15 text-[var(--neon-blue)]">
        <Upload className="h-6 w-6" />
      </div>
      <div className="text-sm font-medium">{label}</div>
      <div className="font-mono text-xs text-muted-foreground">Files never leave your device</div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />
    </button>
  );
}
