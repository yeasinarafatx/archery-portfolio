import type { SiteContent } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function VideoResume({ c }: { c: SiteContent }) {
  return (
    <section id="resume" className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-18">
      <SectionHeading eyebrow="Video resume" title="Hi, I'm Arafat.">
        Start here. A short introduction in my own words.
      </SectionHeading>
      <Reveal delay={100}>
        <YouTubeEmbed
          url={c.resumeVideo.url}
          title={c.resumeVideo.title}
          className="shadow-[0_25px_60px_-25px_rgba(255,90,54,0.3)]"
        />
      </Reveal>
    </section>
  );
}
