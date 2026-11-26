"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Publications({ c }: { c: SiteContent }) {
  const pubs = c.publications || [];
  const [activePdf, setActivePdf] = useState<{ title: string; url: string } | null>(null);

  if (!pubs || pubs.length === 0) return null;

  return (
    <section id="research" className="border-t border-line bg-surface/30 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Academic Research & Biomechanics"
          title="Publications & Sports Science Research"
        >
          My academic work at Jashore University of Science and Technology (JUST) bridges the
          gap between biomechanical engineering and practical recurve archery performance.
          Click any paper to read or inspect the complete PDF.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2">
          {pubs.map((pub, idx) => (
            <Reveal key={pub.id || idx} delay={idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6 transition duration-300 hover:border-accent shadow-sm">
                <div className="space-y-3">
                  {/* Tags and Year */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                      Research Paper · {pub.year}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-surface-2 px-2 py-0.5 text-[10.5px] font-mono text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title & Author */}
                  <h3 className="text-base sm:text-lg font-bold leading-snug text-foreground">
                    {pub.title}
                  </h3>
                  <p className="text-xs font-medium text-muted">
                    {pub.authors} &bull; <span className="text-foreground/80">{pub.venue}</span>
                  </p>

                  {/* Abstract */}
                  <div className="rounded-xl border border-line/60 bg-surface-2/60 p-3.5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-muted mb-1">
                      Abstract / Key Findings
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-foreground/85">
                      {pub.abstract}
                    </p>
                  </div>
                </div>

                {/* PDF Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-line/60 pt-4">
                  {pub.pdfUrl ? (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActivePdf({ title: pub.title, url: pub.pdfUrl! })}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-black transition hover:brightness-110 shadow-sm"
                      >
                        <PdfIcon />
                        <span>View PDF Inline</span>
                      </button>

                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        <span>Open New Tab</span>
                        <span>↗</span>
                      </a>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-line" />
                      <span>PDF Document being finalized (Upload in Admin)</span>
                    </div>
                  )}

                  {pub.externalUrl && (
                    <a
                      href={pub.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-foreground transition"
                    >
                      DOI / Index ↗
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Inline PDF Viewer Modal */}
      {activePdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActivePdf(null)}
        >
          <div
            className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-line bg-surface-2 px-6 py-4">
              <div className="flex items-center gap-3 truncate pr-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-black font-bold text-xs">
                  PDF
                </span>
                <p className="truncate text-sm font-semibold text-foreground">
                  {activePdf.title}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={activePdf.url}
                  download
                  className="hidden rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium text-foreground transition hover:border-accent sm:inline-block"
                >
                  Download PDF ↓
                </a>
                <button
                  type="button"
                  onClick={() => setActivePdf(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted transition hover:bg-accent hover:text-black"
                  aria-label="Close PDF Viewer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* PDF Iframe Viewer */}
            <div className="flex-1 bg-black">
              <iframe
                src={`${activePdf.url}#toolbar=1&view=FitH`}
                className="h-full w-full border-0"
                title={activePdf.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PdfIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}
