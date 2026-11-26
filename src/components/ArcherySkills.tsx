"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { YouTubeEmbed } from "./YouTubeEmbed";

const AUTO_SCROLL_MS = 4500;

export function ArcherySkills({ videos }: { videos: Video[] }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const locked = useRef(false); // set once a video has been clicked/played
  const inView = useRef(false);
  const touchUntil = useRef(0);
  const [active, setActive] = useState(0);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const goTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({
      left: card.offsetLeft - el.offsetLeft - (el.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement;
      const d = Math.abs(c.offsetLeft - el.offsetLeft + c.clientWidth / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  };

  // Auto-scroll: advance one card every few seconds, loop back at the end.
  useEffect(() => {
    const el = track.current;
    if (!el || videos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    const timer = window.setInterval(() => {
      if (
        paused.current ||
        locked.current ||
        !inView.current ||
        document.hidden ||
        Date.now() < touchUntil.current
      )
        return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const first = el.children[0] as HTMLElement | undefined;
        const step = first ? first.clientWidth + 20 : el.clientWidth * 0.85;
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, AUTO_SCROLL_MS);

    // Clicking a YouTube iframe blurs the window: stop auto-scroll so playback isn't disturbed.
    const onBlur = () => {
      window.setTimeout(() => {
        if (el.contains(document.activeElement)) locked.current = true;
      }, 0);
    };
    window.addEventListener("blur", onBlur);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("blur", onBlur);
      io.disconnect();
    };
  }, [videos.length]);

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

        {/* Auto-scroll / swipe hint */}
        <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-muted">
          <span className="inline-block animate-pulse text-accent">⇄</span>
          <span className="sm:hidden">Auto-scrolling · swipe left or right for more videos</span>
          <span className="hidden sm:inline">Auto-scrolling · use the arrows or drag sideways for more videos</span>
        </div>
      </div>

      <Reveal delay={100}>
        <div
          ref={track}
          onScroll={onScroll}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") paused.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") paused.current = false;
          }}
          onTouchStart={() => {
            touchUntil.current = Date.now() + 10000;
          }}
          onClick={() => {
            locked.current = true;
          }}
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

        {videos.length > 1 && (
          <div className="mt-3 flex items-center justify-center gap-2" aria-label="Video position">
            {videos.map((v, i) => (
              <button
                key={v.id}
                type="button"
                aria-label={`Go to video ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-accent" : "w-2 bg-line hover:bg-muted"
                }`}
              />
            ))}
          </div>
        )}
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
