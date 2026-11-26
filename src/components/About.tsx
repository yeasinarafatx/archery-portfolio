import Image from "next/image";
import type { SiteContent } from "@/lib/content";
import { PhotoSlot, TargetRings } from "./PhotoSlot";
import { Reveal } from "./Reveal";

export function About({ c }: { c: SiteContent }) {
  return (
    <>
      {/* Hero + About */}
      <section id="top" className="relative overflow-hidden pt-18 sm:pt-24 pb-12 sm:pb-16">
        <TargetRings className="pointer-events-none absolute -right-20 -top-20 h-[380px] w-[380px] sm:-right-48 sm:-top-40 sm:h-[720px] sm:w-[720px] animate-[ring-pulse_6s_ease-in-out_infinite] text-line opacity-30" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-accent font-semibold">
                {c.about.heading}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl text-foreground">
              {c.name}
            </h1>
            <p className="mt-2.5 text-sm sm:text-lg text-muted">{c.tagline}</p>

            {/* Mobile-Only Prominent Photo Card */}
            <div className="my-5 block lg:hidden">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl border border-line shadow-xl">
                <PhotoSlot photo={c.heroPhoto} priority />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                <div className="absolute bottom-2.5 inset-x-2.5 rounded-xl border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md flex items-center justify-between text-xs">
                  <span className="font-medium text-white">Recurve Target Archer</span>
                  <span className="font-mono text-[10px] text-accent font-semibold">BAN #52001</span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-foreground/85">
              {c.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-accent pl-3.5 py-0.5 text-sm sm:text-base font-medium text-foreground">
              {c.about.request}
            </p>

            {/* Touch-Friendly Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href="#resume"
                className="flex min-h-[46px] items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-black transition hover:brightness-110 shadow-md shadow-accent/25 active:scale-[0.98]"
              >
                Watch my video resume
              </a>
              <a
                href="#skills"
                className="flex min-h-[46px] items-center justify-center rounded-full border border-line bg-surface/80 px-6 py-2.5 text-sm font-medium transition hover:border-foreground hover:bg-surface-2 active:scale-[0.98]"
              >
                See me shoot
              </a>
            </div>

            {/* Quick Hero Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line/40 pt-3.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted font-semibold">
                Connect:
              </span>
              {c.socials
                .filter((s) => !s.label.toLowerCase().includes("youtube"))
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-line/70 bg-surface/80 px-3 py-1 text-xs font-medium text-foreground/80 transition hover:border-accent hover:text-accent hover:bg-surface-2"
                    aria-label={s.label}
                  >
                    <HeroSocialIcon label={s.label} />
                    <span>{s.label}</span>
                  </a>
                ))}
            </div>
          </Reveal>

          {/* Desktop Photo Card */}
          <Reveal delay={150} className="hidden lg:block">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-line shadow-2xl lg:max-w-md">
              <PhotoSlot photo={c.heroPhoto} priority />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/5" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facts + achievements + photos */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4 shadow-lg">
              {c.about.facts.map((f) => (
                <div key={f.label} className="bg-background p-4 sm:p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <dt className="text-[11px] uppercase tracking-wider font-mono text-muted">{f.label}</dt>
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-2 border border-line/60">
                      {factIcon(f.label)}
                    </div>
                  </div>
                  <dd className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-stretch sm:mt-12">
            <div className="flex flex-col">
              <Reveal>
                <h3 className="mb-4 text-xl font-semibold">Achievements</h3>
              </Reveal>
              <ul className="flex flex-1 flex-col gap-3">
                {c.achievements.map((a, i) => (
                  <li key={a.id} className="flex flex-1">
                    <Reveal delay={i * 60} className="flex w-full">
                      <div className="flex w-full flex-col justify-center rounded-xl border border-line bg-surface p-4 transition hover:border-accent/40">
                        <p className="text-sm font-semibold text-foreground">{a.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">{a.detail}</p>
                        {a.link && (
                          <a
                            href={a.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                          >
                            <span>Verify</span>
                            <span>→</span>
                          </a>
                        )}
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col">
              <Reveal>
                <h3 className="mb-4 text-xl font-semibold">Moments</h3>
              </Reveal>
              <div className="grid grid-cols-2 gap-3">
                {c.aboutPhotos.slice(0, 4).map((p, i) => (
                  <Reveal key={p.id} delay={i * 60}>
                    <div className="aspect-square overflow-hidden rounded-xl border border-line">
                      <PhotoSlot photo={p} />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function factIcon(label: string) {
  const norm = label.toLowerCase();
  if (norm.includes("medal")) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    );
  }
  if (norm.includes("fivics")) {
    return (
      <div className="flex h-5 w-5 items-center justify-center overflow-hidden rounded bg-white p-0.5 shadow-xs">
        <Image
          src="/logos/fivics-logo.png"
          alt="FIVICS"
          width={18}
          height={18}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  if (norm.includes("coach")) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function HeroSocialIcon({ label }: { label: string }) {
  const norm = label.toLowerCase();
  if (norm.includes("facebook")) {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (norm.includes("linkedin")) {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    );
  }
  if (norm.includes("instagram")) {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
