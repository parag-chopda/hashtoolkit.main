import { ALGORITHMS, type HashAlgorithm } from "@/lib/hash";

export function AlgoSelect({
  value,
  onChange,
}: {
  value: HashAlgorithm;
  onChange: (v: HashAlgorithm) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {ALGORITHMS.map((a) => {
        const active = a === value;
        return (
          <button
            key={a}
            type="button"
            onClick={() => onChange(a)}
            className={
              "rounded-lg border px-4 py-2 font-mono text-sm font-semibold transition-all " +
              (active
                ? "border-[oklch(0.72_0.18_230)] bg-[oklch(0.72_0.18_230)]/15 text-[var(--neon-blue)] glow-blue"
                : "border-border bg-card/40 text-muted-foreground hover:border-[oklch(0.72_0.18_230)]/40 hover:text-foreground")
            }
          >
            {a}
          </button>
        );
      })}
    </div>
  );
}
