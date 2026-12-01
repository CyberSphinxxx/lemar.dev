export const additionalProjects = [
  {
    name: "LAFINA",
    slug: "lafina",
    category: "Academic tools · Product website",
    kind: "web",
    accent: "rose",
    tagline: "An academic assistant that speaks your schedule.",
    description:
      "The product website for LAFINA, a voice-first, offline-first academic scheduling assistant for university students.",
    overview:
      "LAFINA addresses the class schedules, exams, and tasks that get lost among everyday notifications. The product website explains its voice-first reminders, on-device assistant, calendar, and notes, and shows the application across mobile and desktop.",
    focus:
      "Making an offline academic assistant understandable before someone downloads it.",
    url: "https://lafina-nine.vercel.app",
    github: "https://github.com/LAFINA-AI/lafina-page",
    stack: {
      React: "simple-icons:react",
      TypeScript: "simple-icons:typescript",
      Vite: "simple-icons:vite",
      "Three.js": "simple-icons:threedotjs",
      "Tailwind CSS": "simple-icons:tailwindcss",
    },
    notes: [
      {
        title: "Show the product, not only the promise",
        body: "The website includes actual onboarding, calendar, chat, and note screens. These give the voice-first concept something concrete: a student can see how the assistant fits around an ordinary academic day.",
      },
      {
        title: "Explain the offline approach",
        body: "The product presentation centers on local speech processing and reminders. A privacy explanation, comparison page, FAQs, and roadmap provide room for details that do not belong in a short introduction.",
      },
      {
        title: "One story across formats",
        body: "The React and TypeScript site includes a desktop product page as well as the mobile application showcase. Three.js and motion support the presentation around the actual product material.",
      },
    ],
  },
  {
    name: "MinePeak",
    slug: "minepeak",
    category: "Game systems · Prototype",
    kind: "games",
    accent: "mint",
    tagline: "Two game runtimes. One very unusual world.",
    description:
      "A Windows solo-play prototype that links Minecraft Java gameplay with PEAK’s world, adapted from PeakCraft and SkyCraft.",
    overview:
      "MinePeak connects a PEAK BepInEx plugin to a separate Minecraft Fabric client and integrated server. Minecraft supplies its player mechanics, blocks, inventory, and interface; PEAK supplies the scenery and expedition world. The prototype is adapted from the upstream PeakCraft and SkyCraft projects.",
    focus:
      "Coordinating rendering, physics, and control ownership across two running games.",
    github: "https://github.com/CyberSphinxxx/MinePeak",
    status: "Solo-play prototype",
    stack: {
      "C#": "simple-icons:csharp",
      Java: "simple-icons:openjdk",
      Unity: "simple-icons:unity",
      ".NET": "simple-icons:dotnet",
    },
    notes: [
      {
        title: "A careful handoff",
        body: "Switching control requires the two runtimes to agree on the player’s position and current ownership. The documented bridge uses shared-memory messages, teleport acknowledgements, and collision availability to coordinate that transition.",
      },
      {
        title: "Render the additions in the host world",
        body: "Minecraft exports block meshes, entities, the avatar, and a transparent interface. The Unity side consumes those updates and composites them into the PEAK view.",
      },
      {
        title: "Keep the scope honest",
        body: "The repository documents Windows solo play, approximate collision sampling, and remaining expedition tests. Upstream attribution is preserved; the project does not redistribute either game or establish multiplayer support.",
      },
    ],
  },
  {
    name: "BlockTheSlop",
    slug: "blocktheslop",
    category: "Product website · Browser tools",
    kind: "web",
    accent: "lime",
    tagline: "A clearer explanation of a quieter feed.",
    description:
      "The marketing and documentation website for a local-first browser extension that filters low-quality YouTube videos.",
    overview:
      "BlockTheSlop’s website explains a browser extension for filtering automated, repetitive, and low-quality YouTube content. This repository is the public website and documentation, separate from the extension itself.",
    focus:
      "Communicating how a filtering tool works without overstating its capabilities.",
    url: "https://block-the-slop.vercel.app",
    github: "https://github.com/CyberSphinxxx/BlockTheSlopWebsite",
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      React: "simple-icons:react",
      TypeScript: "simple-icons:typescript",
      CSS: "simple-icons:css3",
    },
    notes: [
      {
        title: "Keep the explanation concrete",
        body: "Features, how-it-works, FAQ, changelog, privacy, and support pages give different visitor questions their own destination. The site keeps extension source and release artifacts in the separate extension repository.",
      },
      {
        title: "A small interactive footprint",
        body: "Next.js and TypeScript serve the content with client JavaScript limited to interactions such as theme switching, mobile navigation, and disclosures. The website contains no analytics, cookies, forms, or database.",
      },
      {
        title: "Build consistency into the system",
        body: "Handwritten CSS uses a layered token system. The repository includes visual baselines, accessibility checks, copy guards, and configuration that leaves unknown release or store links unset.",
      },
    ],
  },
  {
    name: "ReviewTayo",
    slug: "reviewtayo",
    category: "Education · Study platform",
    kind: "web",
    accent: "blue",
    tagline: "Practice with a plan, not just a question bank.",
    description:
      "A study companion for Philippine exam preparation, with practice quizzes, progress tracking, and weak-area insights.",
    overview:
      "ReviewTayo brings exam practice, progress, and review habits into one study companion. Its documented architecture begins with Philippine civil service exam preparation and separates the exam engine from exam-specific configuration.",
    focus: "Connecting practice results to a more useful next study session.",
    url: "https://www.reviewtayo.online",
    github: "https://github.com/CyberSphinxxx/reviewtayo",
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      TypeScript: "simple-icons:typescript",
      React: "simple-icons:react",
      PostgreSQL: "simple-icons:postgresql",
      "Drizzle ORM": "simple-icons:drizzle",
    },
    notes: [
      {
        title: "An exam has a rhythm",
        body: "The platform describes a continuous exam timer and structured question selection. The aim is to keep practice connected to the pacing and endurance of a longer examination.",
      },
      {
        title: "Make the next step visible",
        body: "The dashboard connects practice with progress, weak-area insights, and review habits. Mistakes, bookmarks, and study notes offer ways to return to material that needs attention.",
      },
      {
        title: "Separate the engine from the exam",
        body: "The exam engine is designed around configuration for question distribution, time limits, and scoring. That separation makes additional exam formats possible without duplicating the core workflow.",
      },
    ],
  },
  {
    name: "Zoltraak",
    slug: "zoltraak",
    category: "Game automation · Companion bot",
    kind: "games",
    accent: "lavender",
    tagline: "A companion with a job to do.",
    description:
      "An autonomous Minecraft companion built with Node.js and Mineflayer, combining navigation, resource tasks, storage, and contextual interaction.",
    overview:
      "Zoltraak is a Minecraft companion bot with a broad set of survival tasks: gathering resources, maintaining farms, sorting storage, crafting, and navigating to its owner. The repository also documents a web dashboard and live visualization.",
    focus: "Coordinating many small tasks into a useful in-game companion.",
    github: "https://github.com/CyberSphinxxx/Zoltraak",
    stack: {
      "Node.js": "simple-icons:nodedotjs",
      JavaScript: "simple-icons:javascript",
      Mineflayer: "ri:robot-2-line",
    },
    notes: [
      {
        title: "Actions need context",
        body: "Resource tasks involve tool choice, pathfinding, inventory, and safety checks. The documented behaviors include replanting after chopping, preserving supplies during sorting, and replacing broken tools.",
      },
      {
        title: "A shared vocabulary",
        body: "Commands expose tasks such as gathering, smelting, delivery, and patrol. That interface turns a large behavior catalog into actions an owner can request.",
      },
      {
        title: "Make behavior observable",
        body: "A dashboard and live visualization complement the chat commands. They provide another surface for understanding the bot’s state while it operates.",
      },
    ],
  },
  {
    name: "Linkedit",
    slug: "linkedit",
    category: "Productivity · Personal library",
    kind: "web",
    accent: "lavender",
    tagline: "Keep the link. Find the idea again.",
    description:
      "A personal link library with metadata extraction, custom tags, search, and embedded media.",
    overview:
      "Linkedit, styled as LinkedIT in its repository, turns saved links into a searchable personal library. Metadata extraction adds titles, thumbnails, and descriptions; tags give a collection its own structure.",
    focus:
      "The gap between saving something useful and finding it when it matters.",
    url: "https://www.linkedit.online",
    github: "https://github.com/CyberSphinxxx/Linkedit",
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      React: "simple-icons:react",
      Firebase: "simple-icons:firebase",
      "Tailwind CSS": "simple-icons:tailwindcss",
    },
    notes: [
      {
        title: "Give a link some context",
        body: "Automatic metadata extraction brings in thumbnails, titles, and descriptions. Custom tags and instant search provide routes back through the collection.",
      },
      {
        title: "Keep useful media close",
        body: "YouTube playback and an image lightbox let people inspect some saved material without leaving the application.",
      },
      {
        title: "A personal workspace",
        body: "Google sign-in, Firestore storage, a theme library, and favorites support a library that belongs to the person using it. The interface is built with Next.js and React.",
      },
    ],
  },
  {
    name: "Techdle",
    slug: "techdle",
    category: "Daily puzzle · IT troubleshooting",
    kind: "games",
    accent: "blue",
    tagline: "One support ticket. Six guesses.",
    description:
      "A daily IT troubleshooting puzzle that asks players to identify a failing component, with an archive and account-synced progress.",
    overview:
      "Techdle turns IT troubleshooting into a daily puzzle. A player gets six guesses to identify the root cause of a support ticket, with an archive for practice and optional account sync for stats across devices.",
    focus: "Making technical diagnosis into a small daily habit.",
    url: "https://playtechdle.com",
    github: "https://github.com/CyberSphinxxx/Techdle",
    stack: {
      "Next.js": "simple-icons:nextdotjs",
      TypeScript: "simple-icons:typescript",
      Firebase: "simple-icons:firebase",
      "Tailwind CSS": "simple-icons:tailwindcss",
    },
    notes: [
      {
        title: "A shared daily question",
        body: "Date-seeded puzzle selection gives the day a consistent support ticket. The archive makes past puzzles available for additional practice.",
      },
      {
        title: "Accept how people answer",
        body: "Alias mapping and Levenshtein-distance validation allow for different ways of naming a technical component, keeping the focus on diagnosis.",
      },
      {
        title: "Keep progress portable",
        body: "Players can remain anonymous or use Google or GitHub through Firebase to sync stats. High-contrast themes and an installable PWA broaden the ways to play.",
      },
    ],
  },
  {
    name: "MagicGardenBot",
    slug: "magicgardenbot",
    category: "Computer vision · Project retrospective",
    kind: "ai",
    accent: "mint",
    tagline: "A lesson in where useful tools should stop.",
    description:
      "A Python and OpenCV automation experiment taken down at the original game developers’ request, with a documented proposal to pivot toward permitted quality-of-life tools.",
    overview:
      "MagicGardenBot began as an experiment with Python automation and OpenCV. The developers of the original game asked me to take it down. That conversation changed the direction of the project: technical curiosity also has to account for the people maintaining the game and the community playing it.",
    focus: "Learning that a tool’s impact is part of the engineering problem.",
    github: "https://github.com/CyberSphinxxx/Garden-Game-QoL",
    status: "Original automation retired",
    stack: { Python: "simple-icons:python", OpenCV: "simple-icons:opencv" },
    notes: [
      {
        title: "The original experiment",
        body: "The project explored computer vision and automated gameplay. The public status update explains why continuous AFK farming could put pressure on an indie game’s economy and server resources.",
      },
      {
        title: "Listening and changing direction",
        body: "After the developers’ request, I took a step back. The repository documents removing full AFK automation and game assets, and changing the project’s name to distinguish it from the official game.",
      },
      {
        title: "The lessons I’m taking forward",
        body: "Treat a platform’s modding policy as an engineering constraint from the start. Discuss boundaries early. Consider other players, the game economy, and the developer’s costs alongside whether the code works. The proposed next chapter focuses on analytics and notifications rather than continuous AFK automation.",
      },
    ],
  },
  {
    name: "Daily Bread",
    slug: "daily-bread",
    category: "Wellbeing · Progressive web app",
    kind: "web",
    accent: "rose",
    tagline: "One verse. A little room to reflect.",
    description:
      "A daily devotional PWA with one verse per day, offline access, saved favorites, audio, and sharing.",
    overview:
      "Daily Bread is a digital devotional designed around one moment of reflection each day. It offers a single daily verse rather than an endless feed, with offline access and a small set of personalization tools.",
    focus: "Giving a quiet interaction enough space to be useful.",
    url: "https://dailybread-ph.vercel.app",
    github: "https://github.com/CyberSphinxxx/DailyBread",
    stack: {
      React: "simple-icons:react",
      Vite: "simple-icons:vite",
      "Tailwind CSS": "simple-icons:tailwindcss",
      PWA: "simple-icons:pwa",
    },
    notes: [
      {
        title: "A deliberate stopping point",
        body: "One verse per day sets the pace. The product removes the next-item loop so the reading itself can hold attention.",
      },
      {
        title: "Reflection in different forms",
        body: "Text-to-speech reads the verse aloud. Font and theme choices, saved favorites, and offline access support different reading contexts.",
      },
      {
        title: "Make a small thing shareable",
        body: "Image generation, text copying, and native sharing provide ways to pass a verse along. React, local storage, and a PWA build support the experience.",
      },
    ],
  },
];
