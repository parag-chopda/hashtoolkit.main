import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { HashHistoryPanel } from "@/components/hash-history";
import { PageHeader } from "./text";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Hash History — Hash Toolkit" },
      {
        name: "description",
        content: "Revisit and copy previously generated text and file hashes — stored locally in your browser.",
      },
    ],
  }),
  component: HistoryPage,
});

type Tab = "all" | "text" | "file";

function HistoryPage() {
  const [tab, setTab] = useState<Tab>("all");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Tool 04"
        title="Hash History"
        desc="Every hash you generate is saved locally to your browser. Revisit, copy, or clear them anytime — nothing is ever transmitted."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {(["all", "text", "file"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "rounded-lg border px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors " +
              (tab === t
                ? "border-[var(--neon-blue)]/60 bg-[var(--neon-blue)]/10 text-[var(--neon-blue)]"
                : "border-border bg-card/40 text-muted-foreground hover:text-foreground")
            }
          >
            {t === "all" ? "All" : t === "text" ? "Text" : "File"}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <HashHistoryPanel filter={tab === "all" ? undefined : tab} />
      </div>
    </AppShell>
  );
}
