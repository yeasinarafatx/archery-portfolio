"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/content";

const links = [
  { href: "#top", label: "About", icon: "👤" },
  { href: "#results", label: "Results", icon: "🏅" },
  { href: "#resume", label: "Resume", icon: "🎬" },
  { href: "#skills", label: "Form", icon: "🏹" },
  { href: "#gallery", label: "Gallery", icon: "📸" },
  { href: "#archer-target", label: "App", icon: "🎯" },
  { href: "#content", label: "Content", icon: "📱" },
  { href: "#research", label: "Research", icon: "📄" },
  { href: "#partnership", label: "Pitch", icon: "🤝" },
  { href: "#roadmap", label: "Roadmap", icon: "📈" },
];

export function Nav({ c }: { c: SiteContent }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-background/85 backdrop-blur-xl">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="text-sm font-semibold tracking-wide text-foreground transition hover:text-accent shrink-0 flex items-center gap-1.5"
            onClick={() => setMobileOpen(false)}
          >
            <span>{c.name}</span>
            <span className="text-accent text-base leading-none">.</span>
          </a>

          {/* Desktop Single-Line Links */}
          <ul className="hidden items-center gap-3.5 lg:flex xl:gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap text-[12.5px] font-medium text-muted transition hover:text-foreground hover:text-accent tracking-normal py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="#contact"
              className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-black transition hover:brightness-110 shadow-sm"
            >
              Contact
            </a>

            {/* Premium Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-foreground transition hover:border-accent active:scale-95 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="15" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* World-Class Full Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-Down Drawer Panel */}
          <div className="relative mt-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto border-b border-line bg-background/98 px-5 py-5 shadow-2xl backdrop-blur-2xl">
            {/* Athlete Quick Status Bar */}
            <div className="mb-4 flex items-center justify-between rounded-xl border border-line/80 bg-surface/90 p-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20 text-accent text-xs font-bold">
                  🏹
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">{c.name}</p>
                  <p className="text-[10px] text-muted">World Archery Athlete #52001</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-accent uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                Active
              </span>
            </div>

            {/* Quick Navigation Links Grid */}
            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">
              Quick Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[42px] items-center gap-2.5 rounded-xl border border-line/50 bg-surface/60 px-3 py-2 text-xs font-medium text-foreground transition hover:border-accent hover:bg-surface-2 hover:text-accent active:bg-surface-2"
                  >
                    <span className="text-xs">{l.icon}</span>
                    <span>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Action Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-2 pt-4 border-t border-line/50">
              <a
                href="#resume"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-black shadow-md shadow-accent/20 active:brightness-95"
              >
                Watch Resume 🎬
              </a>
              <a
                href="#partnership"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-line bg-surface px-3 py-2 text-xs font-medium text-foreground transition active:bg-surface-2"
              >
                FIVICS Proposal 🤝
              </a>
            </div>

            {/* Mobile Social Links Strip */}
            <div className="mt-4 flex items-center justify-between pt-3 text-xs text-muted">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Connect:
              </span>
              <div className="flex items-center gap-2">
                {c.socials
                  .filter((s) => !s.label.toLowerCase().includes("youtube"))
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition hover:border-accent hover:text-accent"
                      aria-label={s.label}
                    >
                      <span className="text-[11px] font-semibold">{s.label.slice(0, 2)}</span>
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
