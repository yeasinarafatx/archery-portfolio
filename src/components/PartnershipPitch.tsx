import Image from "next/image";
import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function PartnershipPitch({ c }: { c: SiteContent }) {
  const p = c.partnershipPitch;
  if (!p) return null;

  return (
    <section id="partnership" className="border-t border-line bg-gradient-to-b from-background via-surface/60 to-background py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Official FIVICS Brand Ambassador Banner */}
        <Reveal>
          <div className="mb-10 sm:mb-12 overflow-hidden rounded-2xl border border-[#0066ff]/40 bg-gradient-to-r from-[#001833]/70 via-surface to-surface p-5 sm:p-7 shadow-2xl shadow-[#0066ff]/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-[#0066ff]/40 bg-white p-2 sm:p-2.5 shadow-lg shadow-black/50">
                  <Image
                    src="/logos/fivics-logo.png"
                    alt="FIVICS Archery - Lead to Victory"
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0066ff]/40 bg-[#0066ff]/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#38bdf8]">
                      Official Brand Proposal
                    </span>
                    <span className="font-mono text-[10.5px] text-muted uppercase tracking-wider">
                      Lead to Victory
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    FIVICS Archery Ambassadorship
                  </h3>
                  <p className="text-xs sm:text-sm text-muted">
                    Dedicated Athlete & Sports Science Partnership · Recurve Archery Division
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-line/60 pt-3 sm:pt-0 gap-1.5">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Equipment Proven</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  <span>Shooting FIVICS Since 2017</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <SectionHeading eyebrow="Sponsorship Proposal" title={p.heading}>
          {p.subheading}
        </SectionHeading>

        {/* Narrative & Problem-Solution Matrix */}
        <Reveal>
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
            {/* The Story & The Problem */}
            <div className="space-y-3.5 sm:space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-0.5 text-[10.5px] font-mono uppercase tracking-wider text-muted">
                <span>The Story & The Challenge</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                A 9-Year Bond with FIVICS & The Comeback Road
              </h3>
              <p className="text-xs sm:text-base leading-relaxed text-foreground/85">
                {p.story}
              </p>
              <div className="rounded-xl border border-accent/30 bg-accent/10 p-3.5 sm:p-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-accent mb-1">
                  The Honest Reality
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-foreground">
                  {p.problem}
                </p>
              </div>
            </div>

            {/* The Solution & Value to Brand */}
            <div className="space-y-3.5 sm:space-y-4 rounded-2xl border border-accent/40 bg-gradient-to-br from-surface-2 via-surface to-surface p-4 sm:p-7 shadow-[0_15px_45px_-20px_rgba(255,90,54,0.2)]">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3 py-0.5 text-[10.5px] font-mono uppercase tracking-wider text-accent font-semibold">
                <span>Mutual Value & Return on Investment</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                Not a Handout — An Active Strategic Ambassadorship
              </h3>
              <p className="text-xs sm:text-base leading-relaxed text-foreground/85">
                {p.solution}
              </p>
              <div className="rounded-xl border border-line bg-background/80 p-3.5 sm:p-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted mb-1">
                  My Core Philosophy
                </p>
                <p className="text-xs sm:text-sm italic leading-relaxed text-foreground/90">
                  &ldquo;I am looking for an opportunity to build a meaningful, long-term partnership with a brand I have genuinely trusted for years. I have the sports science background, creative skill, and dedication to give something valuable back.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Core Value Pillars */}
        <div className="mt-8 sm:mt-12">
          <Reveal>
            <p className="mb-3 sm:mb-4 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.25em] text-accent font-semibold">
              Four Ways I Deliver Direct Value to FIVICS
            </p>
          </Reveal>
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 60}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface p-4 transition duration-300 hover:border-accent shadow-sm">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-accent">
                        0{idx + 1}
                      </span>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-2 border border-line/60">
                        {pillarIcon(idx)}
                      </div>
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-foreground">
                      {pillar.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-3 border-t border-line/60 pt-2">
                    <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] sm:text-[10.5px] font-medium text-accent">
                      {pillar.highlight}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Commitments & Deliverables Box */}
        <Reveal delay={150}>
          <div className="mt-8 sm:mt-10 rounded-2xl border border-line bg-surface p-4 sm:p-8">
            <h4 className="text-base sm:text-xl font-bold tracking-tight text-foreground">
              What I Formally Commit to Deliver to FIVICS
            </h4>
            <p className="mt-1 text-xs sm:text-sm text-muted">
              Measurable deliverables to ensure continuous marketing, social reach, and product authority:
            </p>

            <ul className="mt-4 sm:mt-5 grid gap-2.5 sm:gap-3 sm:grid-cols-2">
              {p.commitments.map((comm) => (
                <li key={comm} className="flex items-start gap-2.5 rounded-lg border border-line/60 bg-surface-2/60 p-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-black">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                    {comm}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line pt-5">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  Ready to finalize details with FIVICS
                </p>
                <p className="text-[11px] sm:text-xs text-muted">
                  Open to custom configurations, contract reviews, and scheduled milestone meetings.
                </p>
              </div>
              <a
                href={`mailto:${c.email}?subject=FIVICS%20Sponsorship%20Proposal%20-%20Yeasin%20Arafat`}
                className="flex w-full sm:w-auto items-center justify-center rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition hover:brightness-110 shadow-md shadow-accent/20 active:scale-[0.98]"
              >
                Discuss Partnership with Arafat →
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function pillarIcon(index: number) {
  if (index === 0) {
    // Biomechanics & Testing
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
        <path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0" />
      </svg>
    );
  }
  if (index === 1) {
    // Creator Reach
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
        <path d="m22 8-6 4 6 4V8Z" />
        <rect width="14" height="12" x="2" y="6" rx="2" />
      </svg>
    );
  }
  if (index === 2) {
    // Archer Target App
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </svg>
    );
  }
  // Grassroots Coaching
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent" aria-hidden>
      <circle cx="12" cy="7" r="4" />
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    </svg>
  );
}
