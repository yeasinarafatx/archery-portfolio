import { About } from "@/components/About";
import { ArcherTarget } from "@/components/ArcherTarget";
import { ArcherySkills } from "@/components/ArcherySkills";
import { Contact } from "@/components/Contact";
import { ContentCreation } from "@/components/ContentCreation";
import { Gallery } from "@/components/Gallery";
import { Nav } from "@/components/Nav";
import { PartnershipPitch } from "@/components/PartnershipPitch";
import { Publications } from "@/components/Publications";
import { Results } from "@/components/Results";
import { Roadmap } from "@/components/Roadmap";
import { VideoResume } from "@/components/VideoResume";
import { getContent } from "@/lib/get-content";

export default async function Home() {
  const c = await getContent();
  return (
    <>
      <Nav c={c} />
      <main>
        <About c={c} />
        <Results c={c} />
        <VideoResume c={c} />
        <ArcherySkills videos={c.shootingVideos} />
        <Gallery c={c} />
        <ArcherTarget c={c} />
        <ContentCreation c={c} />
        <Publications c={c} />
        <PartnershipPitch c={c} />
        <Roadmap c={c} />
      </main>
      <Contact c={c} />
    </>
  );
}
