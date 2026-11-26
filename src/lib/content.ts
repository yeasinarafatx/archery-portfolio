/**
 * All editable site content lives here as typed data.
 * The admin panel will later read/write this same shape, so the
 * components never need to change when we plug in storage.
 *
 * Anything marked PLACEHOLDER is not real data yet - replace it from the admin.
 */

export type Video = {
  id: string;
  title: string;
  /** Pasted YouTube link (unlisted is fine). Empty = "coming soon" card. */
  url: string;
  /** Short label such as "Front view" or "Side view". */
  tag?: string;
};

export type Photo = {
  id: string;
  /** Image URL. Empty = elegant placeholder slot. */
  src: string;
  alt: string;
  caption?: string;
};

export type Achievement = {
  id: string;
  title: string;
  detail: string;
  /** Verification / confirmation link. */
  link?: string;
};

/** One competition result with its public proof. */
export type Result = {
  id: string;
  year: number;
  event: string;
  /** Human text such as "Individual Bronze" or "7th place". */
  result: string;
  medal: "gold" | "silver" | "bronze" | "placing" | "award";
  link: string;
};

export type RoadmapStep = {
  id: string;
  period: string;
  title: string;
  detail: string;
  /** 0-100, drives the height of the progress graph. */
  level: number;
  kind: "past" | "now" | "future";
  /** Optional competition logo URL. */
  logo?: string;
};

export type ContentVideo = {
  id: string;
  title: string;
  platform: "youtube" | "facebook" | "instagram" | "video";
  /** Video link: Supports Facebook Videos & Reels (Click & Play), Google Drive, YouTube, or direct MP4 */
  url: string;
  /** Optional link to original Facebook post or reel shown under the video container */
  facebookUrl?: string;
  /** Optional custom thumbnail image URL */
  thumbnail?: string;
  tag?: string;
  description?: string;
};

export type WorldArcheryData = {
  athleteName: string;
  athleteId: string;
  division: string;
  country: string;
  profileUrl: string;
  biographySummary: string;
  status: string;
};

export type PartnershipPillar = {
  title: string;
  description: string;
  highlight: string;
};

export type PartnershipPitch = {
  heading: string;
  subheading: string;
  story: string;
  problem: string;
  solution: string;
  pillars: PartnershipPillar[];
  commitments: string[];
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number | string;
  abstract: string;
  pdfUrl?: string;
  externalUrl?: string;
  tags: string[];
};

export type SiteContent = {
  name: string;
  tagline: string;
  email: string;
  socials: { label: string; url: string }[];
  heroPhoto: Photo;
  about: {
    heading: string;
    paragraphs: string[];
    request: string;
    facts: { label: string; value: string }[];
  };
  aboutPhotos: Photo[];
  galleryPhotos: Photo[];
  achievements: Achievement[];
  results: Result[];
  worldArcheryUrl: string;
  worldArcheryData: WorldArcheryData;
  resumeVideo: Video;
  shootingVideos: Video[];
  contentVideos: ContentVideo[];
  publications: Publication[];
  archerTarget: {
    status: string;
    summary: string;
    forArchers: string[];
    forFivics: string[];
    partnership: string;
    demoVideo: Video;
    liveUrl: string;
  };
  partnershipPitch: PartnershipPitch;
  roadmap: RoadmapStep[];
};

export const defaultContent: SiteContent = {
  name: "Yeasin Arafat",
  tagline: "Archer · Sports Science Researcher · Level 1 Archery Coach",
  email: "arafat9609@gmail.com",
  socials: [
    {
      label: "Facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/yeasin-arafat-884349369",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/yeasin_arafat_x3",
    },
    { label: "Archer Target", url: "https://archerstarget.netlify.app/" },
  ],
  heroPhoto: { id: "hero", src: "", alt: "Yeasin Arafat with his recurve bow" },

  about: {
    heading: "Who I am",
    paragraphs: [
      "I'm Yeasin Arafat, a third-year Sports Science student at Jashore University of Science and Technology, a researcher in biomechanics, and a former competitive archer from Bangladesh.",
      "I've shot with FIVICS equipment since 2017 - finger tabs, arrows, finger tapes, quivers, arrow rests and more. Over my career I won 10 National Medals in individual and team events and earned my Level 1 Archery Coach certification.",
      "I stepped away from the sport to focus on my studies. Now I want to come back, and I want to do it with the brand that has been in my quiver the whole way.",
    ],
    request:
      "My request to FIVICS: help me return to archery with a complete recurve setup, and let me give back through honest content, research and digital work.",
    facts: [
      { label: "National Medals", value: "10" },
      { label: "With FIVICS since", value: "2017" },
      { label: "Coaching", value: "Level 1" },
      { label: "Studying", value: "Sports Science" },
    ],
  },
  aboutPhotos: [
    { id: "p1", src: "", alt: "Photo slot 1" },
    { id: "p2", src: "", alt: "Photo slot 2" },
    { id: "p3", src: "", alt: "Photo slot 3" },
    { id: "p4", src: "", alt: "Photo slot 4" },
  ],
  galleryPhotos: [
    { id: "g1", src: "", alt: "Tournament Shooting Line", caption: "National Championship Shooting Line" },
    { id: "g2", src: "", alt: "Draw & Anchor Technique", caption: "Form and Anchor Execution" },
    { id: "g3", src: "", alt: "FIVICS Equipment Setup", caption: "FIVICS Finger Tab & Accessories" },
    { id: "g4", src: "", alt: "Level 1 Coaching Session", caption: "Level 1 Coaching & Mentorship" },
    { id: "g5", src: "", alt: "Podium & Medal Ceremony", caption: "National Archery Championship Podium" },
    { id: "g6", src: "", alt: "Target & Scorecard", caption: "Consistent Target Grouping" },
    { id: "g7", src: "", alt: "Biomechanics Research in Action", caption: "Video Technique & Shot Analysis" },
    { id: "g8", src: "", alt: "Training Routine", caption: "Preparing for the Comeback" },
  ],
  achievements: [
    {
      id: "a1",
      title: "10x National Archery Medalist",
      detail:
        "10 national championship medals (2 Gold, 4 Silver, 4 Bronze) across National Championships, Bangladesh Archery League, and Youth National events. Verified with official records.",
    },
    {
      id: "a2",
      title: "Level 1 Archery Coach",
      detail: "Certified after completing multiple coaching courses.",
    },
    {
      id: "a3",
      title: "World Archery athlete profile",
      detail: "Official World Archery profile and biography.",
      link: "https://www.worldarchery.sport/profile/52001/md-yeasin-arafat/biography",
    },
    {
      id: "a4",
      title: "Sports science researcher",
      detail: "Biomechanics and video-based shot-cycle analysis.",
    },
  ],

  worldArcheryUrl:
    "https://www.worldarchery.sport/profile/52001/md-yeasin-arafat/biography",
  worldArcheryData: {
    athleteName: "MD Yeasin Arafat",
    athleteId: "52001",
    division: "Recurve Men",
    country: "Bangladesh (BAN)",
    profileUrl: "https://www.worldarchery.sport/profile/52001/md-yeasin-arafat/biography",
    biographySummary:
      "Officially registered international archery athlete profile on World Archery. Complete tournament biography, international ranking registration, and national sports credentials.",
    status: "Verified International Athlete",
  },
  // Newest first. Each link is the public proof for that result.
  results: [
    {
      id: "res-2025-bal",
      year: 2025,
      event: "Bangladesh Archery League 2025",
      result: "Bronze",
      medal: "bronze",
      link: "https://drive.google.com/file/d/1hTkLEXBrFVl3F55wXPIW76Hh-8vaENQv/view?usp=drivesdk",
    },
    {
      id: "res-2024-indep",
      year: 2024,
      event: "Independence Day Archery Tournament 2024",
      result: "7th place",
      medal: "placing",
      link: "https://www.ianseo.net/TourData/2024/17339/IFRM.php",
    },
    {
      id: "res-2024-youth-team",
      year: 2024,
      event: "6th National Youth Archery Championships 2024",
      result: "Team Silver",
      medal: "silver",
      link: "https://www.ianseo.net/TourData/2024/19902/TFRU21M.php",
    },
    {
      id: "res-2024-youth-ind",
      year: 2024,
      event: "6th National Youth Archery Championships 2024",
      result: "Individual Silver",
      medal: "silver",
      link: "https://www.ianseo.net/TourData/2024/19902/IFRU21M.php",
    },
    {
      id: "res-2024-ranking",
      year: 2024,
      event: "National Ranking Open Tournament 2024",
      result: "5th place",
      medal: "placing",
      link: "https://www.ianseo.net/TourData/2024/19948/IFRM.php",
    },
    {
      id: "res-2023-nat-team",
      year: 2023,
      event: "14th National Archery Championship 2023",
      result: "Team Silver",
      medal: "silver",
      link: "https://www.ianseo.net/TourData/2023/14508/TFRM.php",
    },
    {
      id: "res-2023-bal",
      year: 2023,
      event: "Bangladesh Archery League 2023",
      result: "Champion",
      medal: "gold",
      link: "https://drive.google.com/file/d/1gDg95BV7U5-ownMhyExwXDG5yFMSWJR7/view?usp=drivesdk",
    },
    {
      id: "res-2023-police",
      year: 2023,
      event: "Bangladesh Police Sports Award 2023",
      result: "Archery award",
      medal: "award",
      link: "https://drive.google.com/file/d/1ju13OuJafLfLZFJHthL4kZsVo82fOEAZ/view?usp=drivesdk",
    },
    {
      id: "res-2022-bal",
      year: 2022,
      event: "Bangladesh Archery League 2022",
      result: "Runners-up",
      medal: "silver",
      link: "https://drive.google.com/file/d/1amw3nQKtjDQF0s-ra0BA0Gz0WPkJp7mi/view?usp=drivesdk",
    },
    {
      id: "res-2022-youth-team",
      year: 2022,
      event: "4th Youth National Archery Championship 2022",
      result: "Team Gold (Under 21 Men)",
      medal: "gold",
      link: "https://www.ianseo.net/TourData/2022/12094/MEDLST.pdf?time=2022-10-18+09%3A42%3A16",
    },
    {
      id: "res-2022-youth-ind",
      year: 2022,
      event: "4th Youth National Archery Championship 2022",
      result: "Individual Bronze",
      medal: "bronze",
      link: "https://www.ianseo.net/TourData/2022/12094/IFRU21M.php",
    },
    {
      id: "res-2021-games",
      year: 2021,
      event: "9th Bangladesh Games Archery Championship 2021",
      result: "7th place",
      medal: "placing",
      link: "https://www.ianseo.net/TourData/2021/8235/IFRM.php",
    },
    {
      id: "res-2019-nat",
      year: 2019,
      event: "11th National Archery Championship 2019",
      result: "8th place",
      medal: "placing",
      link: "https://www.ianseo.net/TourData/2019/6635/IFRM.php",
    },
    {
      id: "res-2019-youth-cadet",
      year: 2019,
      event: "3rd Youth National Archery Championship 2019 (Cadet)",
      result: "Individual Bronze",
      medal: "bronze",
      link: "https://www.ianseo.net/TourData/2019/6506/IBRCM.php",
    },
    {
      id: "res-2019-youth-star",
      year: 2019,
      event: "3rd Youth National Archery Championship 2019 (Young Star)",
      result: "Individual Bronze",
      medal: "bronze",
      link: "https://www.ianseo.net/TourData/2019/6506/IBRYM.php",
    },
  ],

  resumeVideo: { id: "resume", title: "Hi, I'm Arafat", url: "" },
  shootingVideos: [
    { id: "v1", title: "Shooting Footage 01", url: "", tag: "Shooting Form" },
    { id: "v2", title: "Shooting Footage 02", url: "", tag: "Shooting Form" },
    { id: "v3", title: "Shooting Footage 03", url: "", tag: "Shooting Form" },
    { id: "v4", title: "Shooting Footage 04", url: "", tag: "Shooting Form" },
  ],

  contentVideos: [
    {
      id: "cv1",
      title: "Recurve Archery Shot Cycle & Biomechanical Analysis",
      platform: "facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      facebookUrl: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      tag: "Technique Breakdown",
      description:
        "Breaking down draw alignment, anchor bone contact, and expansion dynamics using high-frame video analysis.",
    },
    {
      id: "cv2",
      title: "FIVICS Equipment Setup & Finger Tab Tuning",
      platform: "facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      facebookUrl: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      tag: "Gear Setup",
      description:
        "Customizing finger tab platform height, spacer tension, and cordovan leather break-in for consistent release.",
    },
    {
      id: "cv3",
      title: "National Competition Mindset & Practice Vlog",
      platform: "facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      facebookUrl: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      tag: "Training Vlog",
      description:
        "Documenting training volume, arrow volume tracking, and pressure simulation drills for matchplay.",
    },
    {
      id: "cv4",
      title: "Level 1 Coaching Series: Correcting Release Plucking",
      platform: "facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      facebookUrl: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      tag: "Coaching Tip",
      description:
        "Instructional breakdown helping recurve archers maintain rhomboid engagement through the clicker.",
    },
    {
      id: "cv5",
      title: "High-FPS Arrow Flight & Clicker Dynamics",
      platform: "facebook",
      url: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      facebookUrl: "https://www.facebook.com/share/1FD9zp8WdN/?mibextid=wwXIfr",
      tag: "Slow-Motion Analysis",
      description:
        "High-speed 240fps video capturing arrow paradox, vane clearance, and stabilizer vibration dampening.",
    },
  ],

  publications: [
    {
      id: "pub-1",
      title:
        "Kinematic & Biomechanical Analysis of the Recurve Archery Shot Cycle using High-Frame Trajectory Tracking",
      authors: "Yeasin Arafat",
      venue: "Sports Science & Biomechanics Research, Jashore University of Science and Technology (JUST)",
      year: 2025,
      abstract:
        "An investigation into draw-arm alignment, scapular contraction stability, clicker latency, and bow-hand torque variance among competitive recurve archers. Demonstrating how technical metrics directly correlate with 70m arrow grouping precision.",
      pdfUrl: "",
      externalUrl: "",
      tags: ["Biomechanics", "Shot Cycle", "Kinematics", "Recurve Archery"],
    },
    {
      id: "pub-2",
      title:
        "Influence of Finger Tab Platform Ergonomics and Cordovan Leather Consistency on String Release Clearance",
      authors: "Yeasin Arafat",
      venue: "Archery Equipment Ergonomics & Performance Study",
      year: 2024,
      abstract:
        "A quantitative evaluation comparing finger tab platforms, palm spacers, and cordovan leather friction characteristics across varying draw weights, highlighting how equipment precision prevents micro-deflections at release.",
      pdfUrl: "",
      externalUrl: "",
      tags: ["FIVICS Finger Tab", "Equipment Science", "Release Dynamics"],
    },
  ],

  archerTarget: {
    status: "Under development",
    summary:
      "Archer Target is an app I'm building for video-based archery technique and shot-cycle analysis, turning a phone recording into clear, coachable feedback.",
    forArchers: [
      "Break every shot into its phases and see where form drifts",
      "Compare sessions over time with measurable progress",
      "Give coaches a shared, visual language for feedback",
    ],
    forFivics: [
      "Branded training content built around FIVICS equipment",
      "A data-driven angle for reviews: how gear affects form",
      "A long-term tool that keeps FIVICS inside the training routine",
    ],
    partnership:
      "I'm not looking for a one-off deal. I want a lifelong partnership where Archer Target and FIVICS grow together.",
    demoVideo: { id: "at-demo", title: "Archer Target demo", url: "" },
    liveUrl: "https://archerstarget.netlify.app/",
  },

  partnershipPitch: {
    heading: "The FIVICS Partnership Proposition",
    subheading:
      "A Symbiotic, High-Return Partnership Built on Sports Science, Authentic Content & Athletic Comeback",
    story:
      "FIVICS has been my trusted brand since 2017. For 9 years, FIVICS finger tabs, arrows, rests, and quivers accompanied me through 10 national championship medals, coach qualifications, and national titles. When I stepped away to complete my third-year Sports Science degree at JUST, my devotion to archery didn't end — it deepened into academic biomechanics and digital development.",
    problem:
      "The only barrier between me and the competitive shooting line today is the capital cost of a complete international recurve kit (riser, limbs, stabilizers, and accessories) as a full-time university student.",
    solution:
      "By partnering with me, FIVICS is not offering a charity handout. You are investing in an educated brand ambassador who produces high-quality video content, publishes biomechanics analyses, coaches young archers, and champions your brand across Bangladesh and South Asia.",
    pillars: [
      {
        title: "Rigorous Biomechanics & Product Testing",
        description:
          "As a 3rd-year Sports Science researcher, I don't just shoot — I scientifically analyze arrow clearance, string friction, finger tab pressure, and muscular activation. My reviews carry genuine academic and technical weight.",
        highlight: "Science-Backed Product Reviews",
      },
      {
        title: "Creator Reach across Facebook & Reels",
        description:
          "I actively produce tutorials, short-form reels, and competition vlogs, introducing international archery gear to emerging athletes and archery enthusiasts across South Asia and worldwide.",
        highlight: "Engaged Creator Community",
      },
      {
        title: "Archer Target App Synergy",
        description:
          "My shot-cycle analysis application (Archer Target) can feature FIVICS equipment benchmarks and digital training modules, establishing a direct software touchpoint for modern athletes.",
        highlight: "Digital Innovation Partner",
      },
      {
        title: "Grassroots Coaching Ambassadorship",
        description:
          "As a certified Level 1 Archery Coach, I train aspiring athletes. When a coach shoots with and trusts FIVICS, every student in the academy adopts that same benchmark of excellence.",
        highlight: "Next-Generation Influence",
      },
    ],
    commitments: [
      "2x In-depth Facebook & digital video technical training & product review breakdowns per month.",
      "Dedicated social media stories, reels, and gear breakdowns showcasing FIVICS durability.",
      "Prominent FIVICS branding on competition jersey, quiver, chest guard, and official media appearances.",
      "A long-term, loyal partnership committed to representing the brand from national leagues to international stages.",
    ],
  },

  // PLACEHOLDER copy - rewrite from the admin with the real plan.
  roadmap: [
    {
      id: "r1",
      period: "Before",
      title: "Competitive years",
      detail: "10 National Medals, Level 1 coach certification.",
      level: 55,
      kind: "past",
    },
    {
      id: "r2",
      period: "Now",
      title: "Comeback begins",
      detail: "Returning to training while studying and researching.",
      level: 35,
      kind: "now",
    },
    {
      id: "r3",
      period: "Year 1-2",
      title: "Back on the line",
      detail: "Regular competition and a steady stream of FIVICS content.",
      level: 60,
      kind: "future",
    },
    {
      id: "r4",
      period: "Year 3",
      title: "National level",
      detail: "Target national events with data-backed training.",
      level: 78,
      kind: "future",
    },
    {
      id: "r5",
      period: "Year 4-5",
      title: "International stage",
      detail: "Compete, coach and carry FIVICS to a wider audience.",
      level: 95,
      kind: "future",
    },
  ],
};
