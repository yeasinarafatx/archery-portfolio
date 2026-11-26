"use client";

import { useRef } from "react";
import type { Video } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function ArcherySkills({ videos }: { videos: Video[] }) {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section id="skills" className="border-y border-line bg-surface/40 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Archery skills" title="Watch me shoot.">
            High-definition shooting footage in 1080p demonstrating recurve technique, rhythm, shot-cycle
            consistency, and FIVICS equipment performance.
          </SectionHeading>
          <div className="mb-8 hidden gap-2 sm:flex">
            <ArrowButton label="Previous videos" onClick={() => scroll(-1)}>
              ←
            </ArrowButton>
            <ArrowButton label="Next videos" onClick={() => scroll(1)}>
              →
            </ArrowButton>
          </div>
        </div>

        {/* Mobile Swipe Indicator */}
        <div className="flex items-center gap-2 text-[11px] text-muted sm:hidden mb-2 font-mono">
          <span className="text-accent">⇄</span>
          <span>Swipe horizontally to view videos</span>
        </div>
      </div>

      <Reveal delay={100}>
        <div
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-4 pb-3 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        >
          {videos.map((v, idx) => {
            const tag = v.tag && v.tag.trim() ? v.tag : "Shooting Form";
            const title =
              v.title && v.title.trim() && !v.title.startsWith("http")
                ? v.title
                : `Shooting Footage 0${idx + 1}`;

            return (
              <article
                key={v.id}
                className="w-[85vw] max-w-[340px] shrink-0 snap-center sm:max-w-none sm:w-[460px] sm:snap-start rounded-2xl border border-line bg-surface p-3 sm:p-4 transition duration-300 hover:border-accent/40 shadow-lg"
              >
                <YouTubeEmbed url={v.url} title={title} />
                <div className="mt-3 space-y-1.5 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent">
                      {tag}
                    </span>
                    <span className="font-mono text-[10.5px] text-muted uppercase">
                      Video 0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-foreground pt-0.5">{title}</h3>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

function ArrowButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-lg transition hover:border-accent hover:text-accent"
    >
      {children}
    </button>
  );
}
