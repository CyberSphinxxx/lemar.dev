export type ProjectMedia = {
  src: string;
  alt: string;
  caption: string;
  source: string;
  layout?: "phone";
};
export const projectMedia: Record<string, ProjectMedia[]> = {
  lafina: [
    {
      src: "/projects/lafina-calendar.webp",
      alt: "LAFINA weekly calendar with scheduled classes in the mobile app",
      caption:
        "Actual LAFINA mobile calendar screen, from the project repository.",
      source:
        "https://github.com/LAFINA-AI/lafina-page/blob/main/src/assets/dark_calendar_week_screen.png",
      layout: "phone",
    },
    {
      src: "/projects/lafina-chat.webp",
      alt: "LAFINA’s offline assistant chat screen",
      caption: "Actual assistant screen, from the project repository.",
      source:
        "https://github.com/LAFINA-AI/lafina-page/blob/main/src/assets/dark_chat_screen.png",
      layout: "phone",
    },
  ],
  blocktheslop: [
    {
      src: "/projects/blocktheslop-home.webp",
      alt: "BlockTheSlop homepage in its dark theme with extension explanations and a yellow accent",
      caption:
        "Real website screenshot from the repository’s desktop visual baseline.",
      source:
        "https://github.com/CyberSphinxxx/BlockTheSlopWebsite/blob/main/e2e/visual-baseline.spec.ts-snapshots/home-1440-dark-chromium-win32.png",
    },
  ],
  reviewtayo: [
    {
      src: "/projects/reviewtayo-home.png",
      alt: "ReviewTayo homepage with the Review smarter, Pass sooner headline, study actions, and owl mascot",
      caption: "Current ReviewTayo homepage screenshot, supplied by Lemar.",
      source: "https://www.reviewtayo.online",
    },
  ],
  minepeak: [
    {
      src: "/projects/minepeak-blocks.webp",
      alt: "Minecraft blocks and hotbar rendered inside the PEAK airport scene",
      caption:
        "Gameplay image from upstream PeakCraft documentation preserved in MinePeak. The prototype’s upstream work is credited in the repository.",
      source:
        "https://github.com/CyberSphinxxx/MinePeak/blob/main/vendor/PeakCraft/docs/images/peakcraft-blocks.jpg",
    },
  ],
  "daily-bread": [
    {
      src: "/projects/daily-bread-home.webp",
      alt: "Daily Bread’s dark devotional screen with a centered daily verse",
      caption: "Actual Daily Bread screenshot published in the project README.",
      source: "https://github.com/CyberSphinxxx/DailyBread#readme",
    },
  ],
  anisekai: [
    {
      src: "/projects/anisekai-design.webp",
      alt: "The Anisekai Figma board showing login, registration, and password recovery screen designs",
      caption:
        "Real Figma design-board capture published in Anisekai’s README; this is design evidence rather than an app runtime screenshot.",
      source: "https://github.com/MobileProgramming-USTP/Anisekai#readme",
    },
  ],
  techdle: [
    {
      src: "/projects/techdle-live.webp",
      alt: "Techdle’s daily support-ticket puzzle entry screen",
      caption: "Public website capture, November 30, 2026.",
      source: "https://playtechdle.com",
    },
  ],
  typeglow: [
    {
      src: "/projects/typeglow-live.webp",
      alt: "TypeGlow’s dark typing-practice interface and difficulty choices",
      caption: "Public website capture, November 30, 2026.",
      source: "https://typeglow.vercel.app",
    },
  ],
  studenthub: [
    {
      src: "/projects/studenthub-live.webp",
      alt: "StudentHub dashboard with weekly navigation, schedule, tasks, and focus tools",
      caption: "Public website capture, November 30, 2026.",
      source: "https://studenthub-ustp.vercel.app",
    },
  ],
};
