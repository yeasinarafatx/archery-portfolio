import type { Result, SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const MEDAL_STYLE: Record<Result["medal"], { label: string; cls: string }> = {
  gold: { label: "Gold", cls: "bg-[#e6b800]/15 text-[#f0c419] border-[#e6b800]/40" },
  silver: { label: "Silver", cls: "bg-[#c0c4cc]/15 text-[#d5d8de] border-[#c0c4cc]/40" },
  bronze: { label: "Bronze", cls: "bg-[#cd7f32]/15 text-[#e09a55] border-[#cd7f32]/40" },
  placing: { label: "Top 8", cls: "bg-surface-2 text-muted border-line" },
  award: { label: "Award", cls: "bg-accent/15 text-accent border-accent/40" },
};

/** Short label describing where the proof lives. */
function proofLabel(url: string): string {
  try {
    const host = new URL(url).hostname;
    if (host.includes("ianseo")) return "Official IANSEO Results";
    if (host.includes("google")) return "Official Certificate / Doc";
    if (host.includes("worldarchery")) return "World Archery Record";
  } catch {}
  return "Official Proof";
}

export function Results({ c }: { c: SiteContent }) {
  const count = (m: Result["medal"]) => c.results.filter((r) => r.medal === m).length;
  const totals = [
    { key: "gold" as const, n: count("gold") },
    { key: "silver" as const, n: count("silver") },
    { key: "bronze" as const, n: count("bronze") },
  ];

  const wa = c.worldArcheryData || {
    athleteName: "MD Yeasin Arafat",
    athleteId: "52001",
    division: "Recurve Men",
    country: "Bangladesh (BAN)",
    profileUrl: c.worldArcheryUrl,
    biographySummary:
      "Officially registered international archery athlete profile on World Archery. Complete tournament biography, international ranking registration, and national sports credentials.",
    status: "Verified International Athlete",
  };

  return (
    <section id="results" className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-18">
      <SectionHeading
        eyebrow="Credentials & Proven Record"
        title="Official World Archery Profile & Verified Results"
      >
        Verified tournament record with 10 National Medals (2 Gold, 4 Silver, 4 Bronze) and official placings backed by public,
        third-party proof from World Archery, IANSEO, and the Bangladesh Archery Federation.
      </SectionHeading>

      {/* World Archery Showcase Card */}
      <Reveal>
        <div className="relative mb-6 sm:mb-8 overflow-hidden rounded-2xl border-2 border-accent/40 bg-gradient-to-br from-surface via-surface-2 to-black p-4 sm:p-7 shadow-[0_15px_45px_-15px_rgba(255,90,54,0.2)]">
          {/* Subtle Target watermark */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-accent/15 opacity-20" />

          <div className="relative z-10 flex flex-col gap-4 sm:gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
              {/* World Archery Official Logo Container */}
              <div className="flex items-center gap-3.5 sm:block">
                <div className="h-16 w-16 sm:h-24 sm:w-24 shrink-0 rounded-xl bg-white p-2 shadow-xl flex items-center justify-center ring-2 ring-white/10 transition duration-300 hover:scale-105">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logos/world-archery-logo.png"
                    alt="World Archery Official Federation Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="sm:hidden">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-accent" />
                    {wa.status}
                  </span>
                  <p className="mt-1 font-mono text-[11px] text-muted">ID: #{wa.athleteId}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="hidden sm:flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-accent" />
                    {wa.status}
                  </span>
                  <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    Athlete ID: #{wa.athleteId}
                  </span>
                  <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                    {wa.division}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {wa.athleteName}
                </h3>

                <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-muted">
                  {wa.biographySummary}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-0.5 text-[11px] sm:text-xs text-foreground/80">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>Member: <strong>Bangladesh Archery Federation</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>Discipline: <strong>Recurve Target Archery</strong></span>
                  </div>
                </div>
              </div>
            </div>

            <div className="shrink-0 pt-2 lg:pt-0">
              <a
                href={wa.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition hover:brightness-110 shadow-md shadow-accent/20 active:scale-[0.98] sm:w-auto sm:inline-flex"
              >
                <span>World Archery Profile</span>
                <span className="transition duration-300 group-hover:translate-x-0.5">↗</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bangladesh Archery Federation National Tournaments Banner */}
      <Reveal>
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border border-line bg-surface/80 p-3.5 sm:p-5 shadow-sm">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Bangladesh Archery Federation Official Logo */}
            <div className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 rounded-xl bg-surface-2 p-1.5 border border-line/80 flex items-center justify-center shadow-sm ring-1 ring-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/bangladesh-archery-federation-logo.png"
                alt="Bangladesh Archery Federation Official Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider text-accent font-semibold">
                  National Governing Body
                </span>
                <span className="h-1 w-1 rounded-full bg-muted/60" />
                <span className="text-[10px] sm:text-[11px] text-muted">World Archery Affiliated</span>
              </div>
              <h4 className="text-sm sm:text-lg font-bold text-foreground">
                Bangladesh Archery Federation Sanctioned Records
              </h4>
              <p className="text-[11px] sm:text-xs text-muted mt-0.5">
                National Championships, Premier League & Youth Tournament records
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-0">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 text-xs font-bold text-accent shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>{totals.reduce((acc, t) => acc + t.n, 0)} National Medals</span>
            </span>
            <div className="flex items-center gap-1.5">
              {totals.map(({ key, n }) => (
                <span
                  key={key}
                  className={`inline-flex items-center justify-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold sm:px-2.5 sm:text-xs ${MEDAL_STYLE[key].cls}`}
                >
                  <MedalIcon medal={key} />
                  <span>{n} {MEDAL_STYLE[key].label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Mobile-First Responsive Results List */}
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-md">
        {c.results.map((r, i) => (
          <Reveal key={r.id} delay={Math.min(i, 8) * 35}>
            <li className="flex flex-col gap-2 p-4 transition hover:bg-surface-2/60 sm:grid sm:grid-cols-[4rem_1fr_auto_auto] sm:items-center sm:gap-x-4 sm:px-5 sm:py-3.5">
              {/* Mobile Top Row: Year + Medal Badge + Proof Link */}
              <div className="flex items-center justify-between sm:contents">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-accent/90 sm:text-sm sm:text-muted">
                    {r.year}
                  </span>
                  {/* Medal pill shown on mobile! */}
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold sm:hidden ${MEDAL_STYLE[r.medal].cls}`}
                  >
                    <MedalIcon medal={r.medal} />
                    <span>{MEDAL_STYLE[r.medal].label}</span>
                  </span>
                </div>

                {/* Mobile Direct Proof Link */}
                {r.link && (
                  <a
                    href={r.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-[10.5px] font-medium text-accent active:bg-accent/20 sm:hidden"
                    aria-label={`Verify: ${r.event}`}
                  >
                    <VerifyIcon />
                    <span>Verify ↗</span>
                  </a>
                )}
              </div>

              {/* Tournament Title & Result Description */}
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-foreground sm:text-base">
                  {r.event}
                </p>
                <p className="text-xs text-muted sm:text-sm">{r.result}</p>
              </div>

              {/* Desktop Medal Badge */}
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${MEDAL_STYLE[r.medal].cls}`}
              >
                <MedalIcon medal={r.medal} />
                <span>{MEDAL_STYLE[r.medal].label}</span>
              </span>

              {/* Desktop Verify Button */}
              {r.link ? (
                <a
                  href={r.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden whitespace-nowrap text-xs font-medium text-accent hover:underline sm:flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 transition hover:bg-accent/15"
                  aria-label={`Verify: ${r.event}, ${r.result}`}
                >
                  <VerifyIcon />
                  <span>{proofLabel(r.link)}</span>
                  <span>↗</span>
                </a>
              ) : (
                <span className="hidden text-xs text-muted sm:inline">Official Record</span>
              )}
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function MedalIcon({ medal }: { medal: Result["medal"] }) {
  if (medal === "gold") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <circle cx="12" cy="8" r="7" />
        <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
      </svg>
    );
  }
  if (medal === "silver") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <circle cx="12" cy="8" r="7" />
        <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
      </svg>
    );
  }
  if (medal === "bronze") {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <circle cx="12" cy="8" r="7" />
        <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" />
      </svg>
    );
  }
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8" />
    </svg>
  );
}

function VerifyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
