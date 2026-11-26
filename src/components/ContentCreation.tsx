"use client";

import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ContentCreation({ c }: { c: SiteContent }) {
  const videos = c.contentVideos || [];
  const facebookProfileUrl =
    c.socials.find((s) => s.label.toLowerCase().includes("facebook"))?.url ||
    "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr";

  return (
    <section id="content" className="border-t border-line bg-surface/40 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8 sm:mb-10">
          <SectionHeading
            eyebrow="Archery Creator & Media"
            title="My Content"
          >
            My archery videos and reels on Facebook.
            Tap any video to watch it on Facebook.
          </SectionHeading>
        </div>

        {/* Compact numbered Facebook video links */}
        <Reveal delay={100}>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3">
            {videos.map((item, idx) => {
              const targetUrl =
                (item.url && item.url.trim()) ||
                (item.facebookUrl && item.facebookUrl.trim()) ||
                facebookProfileUrl;
              const n = String(idx + 1).padStart(2, "0");

              return (
                <a
                  key={item.id || idx}
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch Video ${idx + 1} on Facebook`}
                  className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5 transition-all duration-200 hover:border-[#1877f2]/60 hover:bg-[#1877f2]/10 active:scale-[0.98] min-h-[52px]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1877f2]/15 text-[#1877f2] transition group-hover:bg-[#1877f2] group-hover:text-white">
                    <PlayMiniIcon />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-sm font-semibold text-foreground">Video {n}</span>
                    <span className="block truncate text-[10.5px] text-muted">Watch on Facebook</span>
                  </span>
                  <span className="text-xs text-muted transition group-hover:text-[#1877f2]">↗</span>
                </a>
              );
            })}
          </div>
        </Reveal>

        {/* Creator Channel Footnote */}
        <Reveal delay={150}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 p-4 sm:p-5 backdrop-blur">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                <FacebookSmallIcon />
                <span>Yeasin Arafat Official Facebook Page</span>
              </p>
              <p className="text-xs text-muted">
                Follow my archery journey, coaching vlogs, and behind-the-scenes tournament updates on Facebook.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={facebookProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1877f2]/40 bg-[#1877f2]/10 px-4 py-2 text-xs font-semibold text-[#1877f2] transition hover:bg-[#1877f2] hover:text-white active:scale-95 shadow-sm"
              >
                <span>Browse Facebook Page</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FacebookSmallIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function PlayMiniIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
