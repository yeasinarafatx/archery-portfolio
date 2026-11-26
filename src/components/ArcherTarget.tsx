import Image from "next/image";
import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function ArcherTarget({ c }: { c: SiteContent }) {
  const at = c.archerTarget;
  return (
    <section id="archer-target" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-18">
      <div className="mb-2 flex items-center gap-3.5 sm:gap-4">
        <Image
          src="/archer-target-logo.png"
          alt="Archer Target app logo"
          width={72}
          height={72}
          priority={false}
          className="h-14 w-14 sm:h-[72px] sm:w-[72px] shrink-0 rounded-2xl object-contain shadow-lg shadow-black/30"
        />
        <div className="leading-tight">
          <p className="text-lg sm:text-xl font-bold tracking-tight text-foreground">Archer Target</p>
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-muted">
            Scoring &amp; analysis app
          </p>
        </div>
      </div>
      <SectionHeading eyebrow="Archer Target" title="Technology built for the line.">
        {at.summary}
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <YouTubeEmbed url={at.demoVideo.url} title={at.demoVideo.title} />
          <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              {at.status}
            </span>
            <a
              href={at.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1 text-xs font-semibold text-accent transition hover:bg-accent hover:text-black active:scale-95"
            >
              <span>Open Archer Target App</span>
              <span>→</span>
            </a>
          </div>
        </Reveal>

        <div className="space-y-4">
          <BenefitCard title="How it helps archers" items={at.forArchers} />
          <BenefitCard title="How it helps FIVICS" items={at.forFivics} accent />
        </div>
      </div>

      <Reveal delay={100}>
        <p className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 p-5 sm:p-6 text-base sm:text-lg font-medium leading-relaxed">
          {at.partnership}
        </p>
      </Reveal>
    </section>
  );
}

function BenefitCard({
  title,
  items,
  accent = false,
}: {
  title: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <Reveal>
      <div className="rounded-xl border border-line bg-surface p-4 sm:p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className={`text-base font-semibold flex items-center gap-2 ${accent ? "text-accent" : "text-foreground"}`}>
            <span className={`h-2 w-2 rounded-full ${accent ? "bg-accent" : "bg-muted"}`} />
            <span>{title}</span>
          </h3>
          {title.toLowerCase().includes("fivics") && (
            <div className="flex h-6 items-center rounded-lg border border-[#0066ff]/40 bg-white px-2 py-0.5 shadow-sm">
              <Image
                src="/logos/fivics-logo.png"
                alt="FIVICS"
                width={48}
                height={16}
                className="h-3.5 w-auto object-contain"
              />
            </div>
          )}
        </div>
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span className="leading-relaxed">{it}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
