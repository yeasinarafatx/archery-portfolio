"use client";

import { useRef, useState } from "react";
import type { Photo, SiteContent } from "@/lib/content";
import { PhotoSlot } from "./PhotoSlot";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery({ c }: { c: SiteContent }) {
  const photos = c.galleryPhotos && c.galleryPhotos.length > 0 ? c.galleryPhotos : c.aboutPhotos;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  const scroll = (direction: -1 | 1) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left: direction * trackRef.current.clientWidth * 0.75,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="gallery" className="border-t border-line bg-surface/30 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Career Moments"
            title="Archery in Action & Equipment"
          >
            Photos documenting my shooting form, tournaments, coaching sessions, and FIVICS gear
            over the years. Swipe through or click any photo to enlarge.
          </SectionHeading>

          {/* Controls */}
          <div className="mb-8 hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-base transition hover:border-accent hover:text-accent"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-base transition hover:border-accent hover:text-accent"
            >
              →
            </button>
          </div>
        </div>

        {/* Swipeable Carousel */}
        <Reveal>
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {photos.map((p, idx) => (
              <div
                key={p.id || idx}
                onClick={() => p.src && setActivePhoto(p)}
                className={`group relative aspect-[4/3] w-[80vw] max-w-[320px] shrink-0 snap-center sm:max-w-none sm:w-[320px] sm:snap-start overflow-hidden rounded-xl border border-line bg-surface active:scale-[0.99] ${
                  p.src ? "cursor-pointer" : ""
                }`}
              >
                <PhotoSlot photo={p} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition duration-300 group-hover:opacity-100" />
                
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                      {p.caption || p.alt || `Photo ${idx + 1}`}
                    </p>
                    {p.src && (
                      <span className="shrink-0 rounded-full bg-surface-2/80 p-1 text-xs text-muted transition group-hover:bg-accent group-hover:text-black">
                        <ZoomIcon />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Small Grid for fast overview */}
        <Reveal delay={150}>
          <div className="mt-6">
            <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-wider text-muted font-semibold">
              Quick Grid View ({photos.length} photos)
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
              {photos.map((p, idx) => (
                <button
                  type="button"
                  key={`thumb-${p.id || idx}`}
                  onClick={() => p.src && setActivePhoto(p)}
                  className={`group relative aspect-square overflow-hidden rounded-lg border border-line transition hover:border-accent active:scale-95 ${
                    p.src ? "cursor-pointer" : "cursor-default"
                  }`}
                  aria-label={p.alt || `View photo ${idx + 1}`}
                >
                  <PhotoSlot photo={p} />
                  {p.src && (
                    <div className="absolute inset-0 bg-accent/20 opacity-0 transition group-hover:opacity-100" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Mobile-Optimized Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 sm:p-4 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-accent hover:text-black active:scale-90"
              aria-label="Close photo view"
            >
              ✕
            </button>
            <div className="max-h-[65vh] sm:max-h-[75vh] overflow-hidden bg-black/50 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>
            {(activePhoto.caption || activePhoto.alt) && (
              <div className="border-t border-line bg-surface-2 p-3 text-center sm:p-4">
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  {activePhoto.caption || activePhoto.alt}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function ZoomIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}
