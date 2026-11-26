"use client";

import { useState, useTransition, type ReactNode } from "react";
import type {
  Achievement,
  ContentVideo,
  PartnershipPillar,
  Photo,
  Publication,
  Result,
  RoadmapStep,
  SiteContent,
  Video,
} from "@/lib/content";
import { logout, saveContent } from "./actions";
import { cleanVideoUrl, isFacebookVideo } from "@/components/YouTubeEmbed";

const input =
  "w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none focus:border-accent";
const btn =
  "rounded-lg border border-line px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent disabled:opacity-40";

const uid = () => crypto.randomUUID().slice(0, 8);

export function AdminEditor({ initial }: { initial: SiteContent }) {
  const [c, setC] = useState<SiteContent>(initial);
  const [status, setStatus] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  /** Edit a deep copy, then store it. */
  const edit = (fn: (draft: SiteContent) => void) =>
    setC((prev) => {
      const draft = structuredClone(prev);
      fn(draft);
      return draft;
    });

  const save = () =>
    startTransition(async () => {
      setStatus(null);
      const res = await saveContent(c);
      setStatus(
        res.ok
          ? { kind: "ok", text: "Saved. The live site is updated." }
          : { kind: "err", text: res.error ?? "Save failed." },
      );
    });

  return (
    <div className="mx-auto max-w-4xl px-5 pb-32 pt-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Admin</p>
          <h1 className="text-3xl font-semibold">Edit your site</h1>
        </div>
        <div className="flex gap-3">
          <a href="/" target="_blank" className={btn}>
            View site ↗
          </a>
          <form action={logout}>
            <button className={btn}>Log out</button>
          </form>
        </div>
      </header>

      <div className="space-y-4">
        <Card title="Profile & contact" open>
          <Text label="Name" value={c.name} onChange={(v) => edit((d) => void (d.name = v))} />
          <Text label="Tagline" value={c.tagline} onChange={(v) => edit((d) => void (d.tagline = v))} />
          <Text label="Email" value={c.email} onChange={(v) => edit((d) => void (d.email = v))} />
          <Label text="Hero photo">
            <ImageField
              value={c.heroPhoto.src}
              onChange={(u) => edit((d) => void (d.heroPhoto.src = u))}
            />
          </Label>
          <h4 className="pt-2 text-sm font-medium">Social links</h4>
          <List
            items={c.socials}
            onChange={(items) => edit((d) => void (d.socials = items))}
            blank={() => ({ label: "", url: "" })}
            addLabel="Add link"
            render={(s, set) => (
              <div className="grid gap-2 sm:grid-cols-2">
                <Text label="Label" value={s.label} onChange={(v) => set({ ...s, label: v })} />
                <Text label="URL" value={s.url} onChange={(v) => set({ ...s, url: v })} />
              </div>
            )}
          />
        </Card>

        <Card title="About & achievements">
          {c.about.paragraphs.map((p, i) => (
            <Area
              key={i}
              label={`Paragraph ${i + 1}`}
              value={p}
              onChange={(v) => edit((d) => void (d.about.paragraphs[i] = v))}
            />
          ))}
          <Area
            label="Request to FIVICS (highlighted line)"
            value={c.about.request}
            onChange={(v) => edit((d) => void (d.about.request = v))}
          />
          <h4 className="pt-2 text-sm font-medium">Quick facts</h4>
          <List
            items={c.about.facts}
            onChange={(items) => edit((d) => void (d.about.facts = items))}
            blank={() => ({ label: "", value: "" })}
            addLabel="Add fact"
            render={(f, set) => (
              <div className="grid gap-2 sm:grid-cols-2">
                <Text label="Value (e.g. 12+)" value={f.value} onChange={(v) => set({ ...f, value: v })} />
                <Text label="Label" value={f.label} onChange={(v) => set({ ...f, label: v })} />
              </div>
            )}
          />
          <h4 className="pt-2 text-sm font-medium">Achievements</h4>
          <List<Achievement>
            items={c.achievements}
            onChange={(items) => edit((d) => void (d.achievements = items))}
            blank={() => ({ id: uid(), title: "", detail: "", link: "" })}
            addLabel="Add achievement"
            render={(a, set) => (
              <div className="space-y-2">
                <Text label="Title" value={a.title} onChange={(v) => set({ ...a, title: v })} />
                <Area label="Details" value={a.detail} onChange={(v) => set({ ...a, detail: v })} />
                <Text
                  label="Verification link (optional)"
                  value={a.link ?? ""}
                  onChange={(v) => set({ ...a, link: v })}
                />
              </div>
            )}
          />
          <h4 className="pt-2 text-sm font-medium">About photos</h4>
          <List<Photo>
            items={c.aboutPhotos}
            onChange={(items) => edit((d) => void (d.aboutPhotos = items))}
            blank={() => ({ id: uid(), src: "", alt: "" })}
            addLabel="Add photo"
            render={(p, set) => (
              <div className="space-y-2">
                <ImageField value={p.src} onChange={(u) => set({ ...p, src: u })} />
                <Text label="Description (alt text)" value={p.alt} onChange={(v) => set({ ...p, alt: v })} />
              </div>
            )}
          />
        </Card>

        <Card title="Official World Archery Profile & Verified Results">
          <div className="rounded-xl border border-accent/40 bg-accent/5 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-accent">
              Official World Archery Federation Showcase
            </h4>
            <div className="grid gap-2 sm:grid-cols-2">
              <Text
                label="Athlete Registered Name"
                value={c.worldArcheryData?.athleteName || c.name}
                onChange={(v) => edit((d) => {
                  if (!d.worldArcheryData) d.worldArcheryData = { ...c.worldArcheryData };
                  d.worldArcheryData.athleteName = v;
                })}
              />
              <Text
                label="Athlete World Archery ID (e.g. 52001)"
                value={c.worldArcheryData?.athleteId || "52001"}
                onChange={(v) => edit((d) => {
                  if (!d.worldArcheryData) d.worldArcheryData = { ...c.worldArcheryData };
                  d.worldArcheryData.athleteId = v;
                })}
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Text
                label="Division / Category (e.g. Recurve Men)"
                value={c.worldArcheryData?.division || "Recurve Men"}
                onChange={(v) => edit((d) => {
                  if (!d.worldArcheryData) d.worldArcheryData = { ...c.worldArcheryData };
                  d.worldArcheryData.division = v;
                })}
              />
              <Text
                label="Verification Badge Status"
                value={c.worldArcheryData?.status || "Verified International Athlete"}
                onChange={(v) => edit((d) => {
                  if (!d.worldArcheryData) d.worldArcheryData = { ...c.worldArcheryData };
                  d.worldArcheryData.status = v;
                })}
              />
            </div>
            <Text
              label="World Archery Profile URL"
              value={c.worldArcheryUrl}
              onChange={(v) => edit((d) => {
                d.worldArcheryUrl = v;
                if (d.worldArcheryData) d.worldArcheryData.profileUrl = v;
              })}
            />
            <Area
              label="Biography / Federation Summary"
              value={c.worldArcheryData?.biographySummary || ""}
              onChange={(v) => edit((d) => {
                if (!d.worldArcheryData) d.worldArcheryData = { ...c.worldArcheryData };
                d.worldArcheryData.biographySummary = v;
              })}
            />
          </div>

          <p className="text-sm text-muted pt-2">
            Medal totals on the site are counted automatically from the tournament list below.
          </p>
          <List<Result>
            items={c.results}
            onChange={(items) => edit((d) => void (d.results = items))}
            blank={() => ({
              id: uid(),
              year: new Date().getFullYear(),
              event: "",
              result: "",
              medal: "placing",
              link: "",
            })}
            addLabel="Add result"
            render={(r, set) => (
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-[6rem_1fr_9rem]">
                  <Label text="Year">
                    <input
                      className={input}
                      type="number"
                      value={r.year}
                      onChange={(e) => set({ ...r, year: Number(e.target.value) || r.year })}
                    />
                  </Label>
                  <Text label="Event" value={r.event} onChange={(v) => set({ ...r, event: v })} />
                  <Label text="Type">
                    <select
                      className={input}
                      value={r.medal}
                      onChange={(e) => set({ ...r, medal: e.target.value as Result["medal"] })}
                    >
                      <option value="gold">Gold</option>
                      <option value="silver">Silver</option>
                      <option value="bronze">Bronze</option>
                      <option value="placing">Top placing</option>
                      <option value="award">Award</option>
                    </select>
                  </Label>
                </div>
                <Text
                  label="Result (e.g. Individual Bronze, 7th place)"
                  value={r.result}
                  onChange={(v) => set({ ...r, result: v })}
                />
                <Text
                  label="Verification link"
                  value={r.link}
                  onChange={(v) => set({ ...r, link: v })}
                />
              </div>
            )}
          />
        </Card>

        <Card title="Career Gallery (Highlights & Equipment)">
          <p className="text-sm text-muted">
            Upload 8-10+ photos showcasing your archery career, form, tournaments, and FIVICS equipment.
            Visitors can swipe through them on mobile and desktop, or click to enlarge.
          </p>
          <List<Photo>
            items={c.galleryPhotos || []}
            onChange={(items) => edit((d) => void (d.galleryPhotos = items))}
            blank={() => ({ id: uid(), src: "", alt: "", caption: "" })}
            addLabel="Add gallery photo"
            render={(p, set) => (
              <div className="space-y-2">
                <ImageField value={p.src} onChange={(u) => set({ ...p, src: u })} />
                <Text
                  label="Caption (shown under the photo)"
                  value={p.caption ?? ""}
                  onChange={(v) => set({ ...p, caption: v })}
                />
                <Text
                  label="Description / Alt text"
                  value={p.alt}
                  onChange={(v) => set({ ...p, alt: v })}
                />
              </div>
            )}
          />
        </Card>

        <Card title="Videos">
          <p className="text-sm text-muted">
            Paste a Google Drive or YouTube link (unlisted works). Leave empty to show &quot;coming soon&quot;.
          </p>
          <h4 className="text-sm font-medium">Video resume</h4>
          <VideoFields
            v={c.resumeVideo}
            onChange={(v) => edit((d) => void (d.resumeVideo = v))}
          />
          <h4 className="pt-2 text-sm font-medium">Shooting videos (in this order)</h4>
          <List<Video>
            items={c.shootingVideos}
            onChange={(items) => edit((d) => void (d.shootingVideos = items))}
            blank={() => ({ id: uid(), title: "", url: "", tag: "" })}
            addLabel="Add shooting video"
            render={(v, set) => <VideoFields v={v} onChange={set} tag />}
          />
        </Card>

        <Card title="Archer Target">
          <Text
            label="Status"
            value={c.archerTarget.status}
            onChange={(v) => edit((d) => void (d.archerTarget.status = v))}
          />
          <Area
            label="Summary"
            value={c.archerTarget.summary}
            onChange={(v) => edit((d) => void (d.archerTarget.summary = v))}
          />
          <Text
            label="Live app URL"
            value={c.archerTarget.liveUrl}
            onChange={(v) => edit((d) => void (d.archerTarget.liveUrl = v))}
          />
          <h4 className="pt-2 text-sm font-medium">Demo video</h4>
          <VideoFields
            v={c.archerTarget.demoVideo}
            onChange={(v) => edit((d) => void (d.archerTarget.demoVideo = v))}
          />
          <h4 className="pt-2 text-sm font-medium">How it helps archers</h4>
          <StringList
            items={c.archerTarget.forArchers}
            onChange={(items) => edit((d) => void (d.archerTarget.forArchers = items))}
          />
          <h4 className="pt-2 text-sm font-medium">How it helps FIVICS</h4>
          <StringList
            items={c.archerTarget.forFivics}
            onChange={(items) => edit((d) => void (d.archerTarget.forFivics = items))}
          />
          <Area
            label="Partnership message"
            value={c.archerTarget.partnership}
            onChange={(v) => edit((d) => void (d.archerTarget.partnership = v))}
          />
        </Card>

        <Card title="My Archery Content (Direct Facebook Video & Reel Links)">
          <div className="rounded-xl border border-[#1877f2]/30 bg-[#1877f2]/5 p-3.5 space-y-1.5 text-xs">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1877f2]" />
              <span>Facebook Direct Link Integration</span>
            </p>
            <p className="text-muted leading-relaxed">
              আপনার ফেসবুক ভিডিও বা রিলের লিংক সরাসরি নিচে পেস্ট করে দিন। ওয়েবসাইটে ভিজিটররা কার্ডে ক্লিক করলেই সরাসরি আপনার ফেসবুকে গিয়ে ভিডিওটি দেখে আসতে পারবে।
            </p>
          </div>

          <List<ContentVideo>
            items={c.contentVideos || []}
            onChange={(items) => edit((d) => void (d.contentVideos = items))}
            blank={() => ({
              id: uid(),
              title: "",
              platform: "facebook",
              url: "",
              facebookUrl: "",
              thumbnail: "",
              tag: "Reel",
              description: "",
            })}
            addLabel="Add Facebook Video / Reel"
            render={(cv, set) => (
              <div className="space-y-3">
                <div className="grid gap-2 sm:grid-cols-2">
                  <Text
                    label="Video / Reel Title"
                    value={cv.title}
                    onChange={(t) => set({ ...cv, title: t })}
                  />
                  <Text
                    label="Tag (e.g. Reel, Tutorial, Training Vlog, Coaching)"
                    value={cv.tag ?? ""}
                    onChange={(t) => set({ ...cv, tag: t })}
                  />
                </div>

                <Text
                  label="Facebook Video / Reel Link (e.g. https://www.facebook.com/... or https://fb.watch/...)"
                  value={cv.url || cv.facebookUrl || ""}
                  onChange={(u) => {
                    const clean = cleanVideoUrl(u);
                    set({
                      ...cv,
                      url: clean,
                      facebookUrl: clean,
                      platform: "facebook",
                    });
                  }}
                />

                <Area
                  label="Description / Takeaway (1-2 sentences)"
                  value={cv.description ?? ""}
                  onChange={(d) => set({ ...cv, description: d })}
                />
              </div>
            )}
          />
        </Card>

        <Card title="Academic Research & Publications">
          <p className="text-sm text-muted">
            Upload your academic papers and biomechanical research documents. You can upload PDF files up to 25MB.
            Visitors and sponsors can read the full PDF directly in an inline viewer or download it.
          </p>
          <List<Publication>
            items={c.publications || []}
            onChange={(items) => edit((d) => void (d.publications = items))}
            blank={() => ({
              id: uid(),
              title: "",
              authors: "MD Yeasin Arafat",
              venue: "Department of PESS, JUST",
              year: new Date().getFullYear(),
              abstract: "",
              pdfUrl: "",
              externalUrl: "",
              tags: ["Archery", "Biomechanics"],
            })}
            addLabel="Add Research Paper"
            render={(pub, set) => (
              <div className="space-y-3">
                <Text
                  label="Paper Title"
                  value={pub.title}
                  onChange={(t) => set({ ...pub, title: t })}
                />
                <div className="grid gap-2 sm:grid-cols-3">
                  <Text
                    label="Authors"
                    value={pub.authors}
                    onChange={(a) => set({ ...pub, authors: a })}
                  />
                  <Text
                    label="Venue / Institution / Journal"
                    value={pub.venue}
                    onChange={(v) => set({ ...pub, venue: v })}
                  />
                  <Text
                    label="Year"
                    value={String(pub.year)}
                    onChange={(y) => set({ ...pub, year: y })}
                  />
                </div>
                <Text
                  label="Topics / Tags (comma-separated, e.g. Biomechanics, Shot-Cycle, Recurve)"
                  value={pub.tags?.join(", ") ?? ""}
                  onChange={(tg) =>
                    set({
                      ...pub,
                      tags: tg.split(",").map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
                <Area
                  label="Abstract / Key Summary"
                  value={pub.abstract}
                  onChange={(ab) => set({ ...pub, abstract: ab })}
                />
                <Label text="Upload Research PDF Document">
                  <PdfUploadField
                    value={pub.pdfUrl ?? ""}
                    onChange={(u) => set({ ...pub, pdfUrl: u })}
                  />
                </Label>
                <Text
                  label="External Link / DOI / ResearchGate (optional)"
                  value={pub.externalUrl ?? ""}
                  onChange={(u) => set({ ...pub, externalUrl: u })}
                />
              </div>
            )}
          />
        </Card>

        <Card title="FIVICS Sponsorship Proposal & Value Pitch">
          <Text
            label="Heading"
            value={c.partnershipPitch?.heading || ""}
            onChange={(v) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.heading = v;
            })}
          />
          <Text
            label="Subheading"
            value={c.partnershipPitch?.subheading || ""}
            onChange={(v) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.subheading = v;
            })}
          />
          <Area
            label="The 9-Year Story with FIVICS"
            value={c.partnershipPitch?.story || ""}
            onChange={(v) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.story = v;
            })}
          />
          <Area
            label="The Challenge / Financial Barrier"
            value={c.partnershipPitch?.problem || ""}
            onChange={(v) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.problem = v;
            })}
          />
          <Area
            label="The Strategic Solution & Return on Investment"
            value={c.partnershipPitch?.solution || ""}
            onChange={(v) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.solution = v;
            })}
          />

          <h4 className="pt-2 text-sm font-medium">4 Core Value Pillars for FIVICS</h4>
          <List<PartnershipPillar>
            items={c.partnershipPitch?.pillars || []}
            onChange={(pillars) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.pillars = pillars;
            })}
            blank={() => ({ title: "", description: "", highlight: "" })}
            addLabel="Add Value Pillar"
            render={(pil, set) => (
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  <Text label="Pillar Title" value={pil.title} onChange={(t) => set({ ...pil, title: t })} />
                  <Text label="Highlight Tag" value={pil.highlight} onChange={(h) => set({ ...pil, highlight: h })} />
                </div>
                <Area label="Description" value={pil.description} onChange={(ds) => set({ ...pil, description: ds })} />
              </div>
            )}
          />

          <h4 className="pt-2 text-sm font-medium">Deliverables & Commitments</h4>
          <StringList
            items={c.partnershipPitch?.commitments || []}
            onChange={(comms) => edit((d) => {
              if (!d.partnershipPitch) d.partnershipPitch = { ...c.partnershipPitch };
              d.partnershipPitch.commitments = comms;
            })}
          />
        </Card>

        <Card title="Roadmap">
          <p className="text-sm text-muted">
            Level (0-100) sets how high the point sits on the graph. Keep at least two steps.
          </p>
          <List<RoadmapStep>
            items={c.roadmap}
            onChange={(items) => edit((d) => void (d.roadmap = items))}
            blank={() => ({
              id: uid(),
              period: "",
              title: "",
              detail: "",
              level: 50,
              kind: "future",
            })}
            addLabel="Add step"
            minItems={2}
            render={(s, set) => (
              <div className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-3">
                  <Text label="Period" value={s.period} onChange={(v) => set({ ...s, period: v })} />
                  <Label text="Type">
                    <select
                      className={input}
                      value={s.kind}
                      onChange={(e) => set({ ...s, kind: e.target.value as RoadmapStep["kind"] })}
                    >
                      <option value="past">Past</option>
                      <option value="now">Now</option>
                      <option value="future">Future</option>
                    </select>
                  </Label>
                  <Label text="Level (0-100)">
                    <input
                      className={input}
                      type="number"
                      min={0}
                      max={100}
                      value={s.level}
                      onChange={(e) =>
                        set({ ...s, level: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })
                      }
                    />
                  </Label>
                </div>
                <Text label="Title" value={s.title} onChange={(v) => set({ ...s, title: v })} />
                <Area label="Details" value={s.detail} onChange={(v) => set({ ...s, detail: v })} />
                <Label text="Competition logo (optional)">
                  <ImageField value={s.logo ?? ""} onChange={(u) => set({ ...s, logo: u })} />
                </Label>
              </div>
            )}
          />
        </Card>
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4">
          <p
            role="status"
            className={`text-sm ${status?.kind === "err" ? "text-red-400" : "text-green-400"}`}
          >
            {status?.text}
          </p>
          <button
            onClick={save}
            disabled={pending}
            className="rounded-full bg-accent px-7 py-2.5 font-medium text-black transition hover:brightness-110 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- small building blocks ---------- */

function Card({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-line bg-surface">
      <summary className="cursor-pointer list-none px-6 py-4 text-lg font-semibold">
        <span className="mr-2 inline-block text-accent transition group-open:rotate-90">›</span>
        {title}
      </summary>
      <div className="space-y-4 border-t border-line px-6 py-5">{children}</div>
    </details>
  );
}

function Label({ text, children }: { text: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-muted">{text}</span>
      {children}
    </label>
  );
}

function Text({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Label text={label}>
      <input className={input} value={value} onChange={(e) => onChange(e.target.value)} />
    </Label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Label text={label}>
      <textarea
        className={`${input} min-h-24`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Label>
  );
}

function VideoFields({
  v,
  onChange,
  tag,
}: {
  v: Video;
  onChange: (v: Video) => void;
  tag?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Text label="Title" value={v.title} onChange={(t) => onChange({ ...v, title: t })} />
      <Text
        label="Video URL (Facebook, Google Drive, YouTube, or MP4)"
        value={v.url}
        onChange={(u) => onChange({ ...v, url: cleanVideoUrl(u) })}
      />
      {tag && (
        <Text
          label="Tag (e.g. Front, Side, Back)"
          value={v.tag ?? ""}
          onChange={(t) => onChange({ ...v, tag: t })}
        />
      )}
    </div>
  );
}

function ImageField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Upload failed.");
      onChange(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center gap-4">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-background">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-cover" />
        )}
      </div>
      <div className="space-y-1">
        <div className="flex gap-2">
          <label className={`${btn} cursor-pointer`}>
            {busy ? "Uploading…" : value ? "Replace" : "Upload"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              className="hidden"
              disabled={busy}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void upload(f);
                e.target.value = "";
              }}
            />
          </label>
          {value && (
            <button type="button" className={btn} onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}

function PdfUploadField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Upload failed.");
      onChange(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 rounded-xl border border-line bg-surface-2/40 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className={`${btn} cursor-pointer inline-flex items-center gap-2 bg-accent/10 border-accent/40 text-foreground hover:bg-accent hover:text-black`}>
          <span>📄</span>
          <span>{busy ? "Uploading PDF Document…" : value ? "Replace PDF Document" : "Upload PDF (Max 25MB)"}</span>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void upload(f);
              e.target.value = "";
            }}
          />
        </label>
        {value && (
          <>
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
            >
              <span>View Current PDF</span>
              <span>↗</span>
            </a>
            <button
              type="button"
              className="text-xs text-red-400 hover:text-red-300 ml-auto"
              onClick={() => onChange("")}
            >
              Remove PDF
            </button>
          </>
        )}
      </div>
      {value && (
        <p className="font-mono text-[11px] text-muted truncate">
          File URL: {value}
        </p>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

/** Reorderable list with add/remove. */
function List<T>({
  items,
  onChange,
  blank,
  addLabel,
  render,
  minItems = 0,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  blank: () => T;
  addLabel: string;
  render: (item: T, set: (next: T) => void) => ReactNode;
  minItems?: number;
}) {
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-line bg-background p-4">
          <div className="mb-3 flex justify-end gap-2">
            <button type="button" className={btn} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">
              ↑
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => move(i, 1)}
              disabled={i === items.length - 1}
              aria-label="Move down"
            >
              ↓
            </button>
            <button
              type="button"
              className={btn}
              disabled={items.length <= minItems}
              onClick={() => onChange(items.filter((_, k) => k !== i))}
            >
              Delete
            </button>
          </div>
          {render(item, (next) => onChange(items.map((it, k) => (k === i ? next : it))))}
        </div>
      ))}
      <button type="button" className={btn} onClick={() => onChange([...items, blank()])}>
        + {addLabel}
      </button>
    </div>
  );
}

function StringList({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <div key={i} className="flex gap-2">
          <input
            className={input}
            value={it}
            onChange={(e) => onChange(items.map((x, k) => (k === i ? e.target.value : x)))}
          />
          <button
            type="button"
            className={btn}
            onClick={() => onChange(items.filter((_, k) => k !== i))}
          >
            ✕
          </button>
        </div>
      ))}
      <button type="button" className={btn} onClick={() => onChange([...items, ""])}>
        + Add line
      </button>
    </div>
  );
}
