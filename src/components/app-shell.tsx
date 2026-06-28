import { Link } from "@tanstack/react-router";
import { Shield, Terminal } from "lucide-react";
import type { ReactNode } from "react";
import { Toaster } from "sonner";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[oklch(0.72_0.18_230)] to-[oklch(0.82_0.22_150)] glow-blue transition-transform group-hover:scale-105">
              <Shield className="h-5 w-5 text-background" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-mono text-base font-bold tracking-tight">
                Hash<span className="text-gradient">Toolkit</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                cryptographic suite
              </span>
            </div>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            <NavLink to="/text">Text Hash</NavLink>
            <NavLink to="/file">File Hash</NavLink>
            <NavLink to="/verify">Verify</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--neon-green)] glow-green" />
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">secure</span>
          </div>
        </div>
      </header>
      <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
      <footer className="relative mx-auto max-w-7xl px-6 py-8 text-center font-mono text-xs text-muted-foreground">
        All hashing runs locally in your browser. No data leaves your device.
      </footer>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.22 0.04 260 / 0.9)",
            border: "1px solid oklch(0.5 0.08 230 / 0.3)",
            color: "oklch(0.96 0.01 240)",
            backdropFilter: "blur(20px)",
          },
        }}
      />
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-card/60 hover:text-foreground"
      activeProps={{ className: "rounded-md px-3 py-2 text-sm font-medium bg-card/80 text-foreground" }}
    >
      {children}
    </Link>
  );
}
