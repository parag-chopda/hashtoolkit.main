import { createFileRoute, Link } from "@tanstack/react-router";
import { Cpu, Lock, ShieldCheck, Sparkles, Code2, Globe, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "./text";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Hash Toolkit" },
      {
        name: "description",
        content:
          "Hash Toolkit is a browser-native cryptographic suite for generating hashes and verifying file integrity — built with privacy and zero telemetry in mind.",
      },
      { property: "og:title", content: "About Hash Toolkit" },
      {
        property: "og:description",
        content: "Browser-native cryptographic hashing and integrity verification — no servers, no tracking.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Lock,
    title: "Privacy by design",
    desc: "Every byte is processed inside your browser using the Web Crypto API. Files, text, and hashes never leave your device.",
  },
  {
    icon: Cpu,
    title: "Modern crypto stack",
    desc: "MD5 via a vetted client-side library, SHA-1/256/512 via the native SubtleCrypto API for hardware-accelerated speed.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity, not theatre",
    desc: "The verifier highlights the exact characters that differ between an expected and a generated digest — no ambiguity.",
  },
  {
    icon: Sparkles,
    title: "Built for workflows",
    desc: "Streaming chunked hashing for large files, drag-and-drop UX, persistent local history, and one-click copy.",
  },
];

const stack = ["React 19", "TypeScript", "TanStack Router", "Tailwind v4", "Web Crypto API", "crypto-js"];

function AboutPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="About"
        title="A cryptographic toolkit that respects your data."
        desc="Hash Toolkit was built as a professional, dependency-light reference implementation of a modern security utility — usable in real workflows, ideal as a portfolio piece."
      />

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        {pillars.map((p) => (
          <article
            key={p.title}
            className="glass-card rounded-2xl p-6 transition-transform hover:-translate-y-1"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[oklch(0.2_0.05_240)]/60 text-[var(--neon-blue)]">
              <p.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
          </article>
        ))}
      </section>

      <section className="glass-card mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--neon-blue)]">
          <Code2 className="h-3.5 w-3.5" /> Technology
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">Built on a modern web stack</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Hash Toolkit avoids heavy frameworks and backend dependencies. The entire app ships as a
          static SPA that can run offline — useful for air-gapped environments and security audits.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-foreground/90"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="glass-card mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--neon-green)]">
          <Globe className="h-3.5 w-3.5" /> Mission
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          Make everyday <span className="text-gradient">cryptography</span> feel effortless.
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
          Cryptographic hashing underpins password storage, software distribution, blockchain, and
          digital forensics. Hash Toolkit packages those primitives behind a clean, instructive UI
          so students, developers, and security engineers can experiment, verify, and learn — without
          installing a single tool.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/text"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
          >
            Try the toolkit <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/history"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--neon-blue)]/60"
          >
            View hash history
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
