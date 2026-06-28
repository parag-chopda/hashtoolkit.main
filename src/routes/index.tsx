import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck2, FileDigit, ShieldCheck, ArrowRight, Sparkles, Lock, Zap } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hash Toolkit — Cryptographic hash & integrity suite" },
      {
        name: "description",
        content:
          "Generate MD5, SHA-1, SHA-256, SHA-512 hashes for text and files, and verify file integrity — entirely in your browser.",
      },
      { property: "og:title", content: "Hash Toolkit" },
      {
        property: "og:description",
        content: "Browser-based cryptographic hashing and file integrity verification.",
      },
    ],
  }),
  component: Index,
});

const tools = [
  {
    to: "/text",
    title: "Text Hash Generator",
    desc: "Hash strings, passwords, and snippets across MD5, SHA-1, SHA-256, and SHA-512.",
    icon: FileDigit,
    accent: "blue" as const,
  },
  {
    to: "/file",
    title: "File Hash Generator",
    desc: "Drop in any file and compute its cryptographic fingerprint with live progress.",
    icon: FileCheck2,
    accent: "green" as const,
  },
  {
    to: "/verify",
    title: "File Integrity Checker",
    desc: "Verify downloads and archives against an expected hash — instant tamper detection.",
    icon: ShieldCheck,
    accent: "blue" as const,
  },
];

function Index() {
  return (
    <AppShell>
      <section className="relative mb-16 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 font-mono text-xs text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-[var(--neon-green)]" />
          100% client-side · zero telemetry
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          The complete <span className="text-gradient">hash toolkit</span>
          <br />
          for modern security workflows
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Generate cryptographic hashes, fingerprint files, and verify integrity using the Web
          Crypto API — no uploads, no tracking, no compromise.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/text"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02] glow-blue"
          >
            Launch toolkit <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/verify"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--neon-blue)]/60"
          >
            Verify a file
          </Link>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 font-mono text-xs text-muted-foreground">
          <Stat icon={Lock} label="MD5 · SHA-1/256/512" />
          <Stat icon={Zap} label="Streaming · 2 MB chunks" />
          <Stat icon={ShieldCheck} label="Offline-capable" />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.to} {...t} />
        ))}
      </section>
    </AppShell>
  );
}

function Stat({ icon: Icon, label }: { icon: typeof Lock; label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card/40 px-3 py-2">
      <Icon className="h-3.5 w-3.5 text-[var(--neon-blue)]" />
      <span className="truncate">{label}</span>
    </div>
  );
}

function ToolCard({
  to,
  title,
  desc,
  icon: Icon,
  accent,
}: {
  to: string;
  title: string;
  desc: string;
  icon: typeof FileDigit;
  accent: "blue" | "green";
}) {
  const ring = accent === "blue" ? "hover:glow-blue" : "hover:glow-green";
  const color = accent === "blue" ? "text-[var(--neon-blue)]" : "text-[var(--neon-green)]";
  return (
    <Link
      to={to}
      className={`glass-card group relative flex flex-col gap-4 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${ring}`}
    >
      <div
        className={`grid h-12 w-12 place-items-center rounded-xl bg-[oklch(0.2_0.05_240)]/60 ${color}`}
      >
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
      </div>
      <div className="mt-auto inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-foreground/80 group-hover:text-foreground">
        Open tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
