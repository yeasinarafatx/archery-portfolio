import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const W = 1000;
const H = 340;
const PAD_X = 70;
const BASE = 300;
const SCALE = 2.6;

export function Roadmap({ c }: { c: SiteContent }) {
  const steps = c.roadmap;
  const pts = steps.map((s, i) => ({
    x: PAD_X + (i * (W - PAD_X * 2)) / (steps.length - 1),
    y: BASE - s.level * SCALE,
    s,
  }));
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
  const area = `${path} L${pts[pts.length - 1].x} ${BASE} L${pts[0].x} ${BASE} Z`;

  return (
    <section id="roadmap" className="border-t border-line bg-surface/50 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Roadmap" title="Where I am. Where I'm going.">
          From my competitive years, through my comeback, to the next five years, and how
          FIVICS grows alongside me through content.
        </SectionHeading>

        <Reveal>
          {/* Scrollable Graph on Mobile */}
          <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="min-w-[500px] sm:min-w-0 rounded-2xl border border-line bg-background p-3.5 sm:p-6 shadow-inner">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full"
                role="img"
                aria-label="Progress graph from past achievements to future goals"
              >
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff5a36" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ff5a36" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3].map((i) => (
                  <line
                    key={i}
                    x1={PAD_X - 30}
                    x2={W - PAD_X + 30}
                    y1={BASE - i * 80}
                    y2={BASE - i * 80}
                    stroke="#262a32"
                    strokeDasharray="4 6"
                  />
                ))}
                <path d={area} fill="url(#fill)" />
                <path
                  d={path}
                  pathLength={1}
                  className="draw-line"
                  fill="none"
                  stroke="#ff5a36"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {pts.map(({ x, y, s }) => (
                  <g key={s.id}>
                    {s.kind === "now" && (
                      <circle cx={x} cy={y} r="16" fill="#ff5a36" opacity="0.25" />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r="8"
                      fill={s.kind === "future" ? "#0a0b0d" : "#ff5a36"}
                      stroke="#ff5a36"
                      strokeWidth="3"
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </Reveal>

        {/* Responsive Milestone Cards */}
        <ol className="mt-6 sm:mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <li
                className={`h-full rounded-xl border p-4 transition ${
                  s.kind === "now"
                    ? "border-accent bg-accent/10 shadow-sm ring-1 ring-accent/30"
                    : "border-line bg-surface"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-accent font-semibold">
                    {s.period}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 font-mono text-[9px] uppercase font-bold ${
                    s.kind === "now"
                      ? "bg-accent text-black"
                      : s.kind === "future"
                      ? "bg-surface-2 text-muted border border-line"
                      : "bg-surface-2 text-muted"
                  }`}>
                    {s.kind === "now" ? "Current Focus" : s.kind === "future" ? "Goal" : `0${i + 1}`}
                  </span>
                </div>

                {s.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.logo} alt="" className="mb-2 h-7 w-auto" />
                )}
                
                <h3 className="mt-1 text-sm font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
