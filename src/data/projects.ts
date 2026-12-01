import CV from "../../cv.json";
import { additionalProjects } from "./additional-projects";
import { projectMedia } from "./project-media";
import type { ProjectMedia } from "./project-media";

type ProjectNotes = {
  slug: string;
  category: string;
  tagline: string;
  accent: string;
  overview: string;
  focus: string;
  notes: { title: string; body: string }[];
};

const editorial: Record<string, ProjectNotes> = {
  "Coral Vision": {
    slug: "coral-vision",
    category: "Computer vision · Research",
    tagline: "A closer look beneath the surface.",
    accent: "coral",
    overview:
      "Coral Vision is a Django-based web application for research monitoring. It uses YOLOv5 to detect coral in real time and classify it as healthy or bleached.",
    focus: "Making coral health visible through computer vision.",
    notes: [
      {
        title: "From images to observations",
        body: "The detection model identifies coral and classifies its condition. Healthy and bleached categories turn visual input into a focused research observation.",
      },
      {
        title: "A web layer for research",
        body: "Django provides the application layer around the Python detection workflow. The project connects computer vision with a web-based monitoring experience.",
      },
      {
        title: "A focused question",
        body: "The application centers on one distinction: healthy or bleached coral. That narrow scope connects a computer vision workflow to a concrete environmental research question.",
      },
    ],
  },
  Miru: {
    slug: "miru",
    category: "Entertainment · Web app",
    tagline: "Something good to watch next.",
    accent: "lavender",
    overview:
      "Miru is an anime streaming website that brings a modern browsing interface, schedule tracking, and manga support together. It is built with React and TypeScript.",
    focus:
      "An entertainment experience that extends beyond a single watch page.",
    notes: [
      {
        title: "Browse, then settle in",
        body: "Search, seasonal charts, and series metadata lead into an HLS video player. Watch history and a personal library help connect discovering a series with returning to it later.",
      },
      {
        title: "Make room for the schedule",
        body: "Airing schedules offer another way into the library: what is on now and what is coming next. Seasonal browsing adds context beyond a single title or search result.",
      },
      {
        title: "Beyond streaming",
        body: "An integrated manga reader includes fit and reading-direction controls, along with chapter tracking. The React and TypeScript interface connects to a Node.js and Express backend with Firebase for authentication and stored data.",
      },
    ],
  },
  StudentHub: {
    slug: "studenthub",
    category: "Productivity · Student tools",
    tagline: "A little more room to focus.",
    accent: "blue",
    overview:
      "StudentHub brings a dashboard, schedule, task system, and Pomodoro timer into one productivity-focused web app for students. It is built with TypeScript, HTML, CSS, and JavaScript.",
    focus: "Bringing the moving parts of student life into one place.",
    notes: [
      {
        title: "One view of the day",
        body: "A dashboard and schedule give academic work a common starting point, keeping an overview close to the tasks that need attention.",
      },
      {
        title: "Turn work into tasks",
        body: "The task system provides a place to organize academic responsibilities alongside the schedule.",
      },
      {
        title: "Make time for focus",
        body: "The Pomodoro timer adds a focused work rhythm to the planning tools. It connects organizing work with actually spending time on it.",
      },
    ],
  },
  AnonyWall: {
    slug: "anonywall",
    category: "Community · Web app",
    tagline: "A place for the unsaid.",
    accent: "rose",
    overview:
      "AnonyWall is an interactive web application for sharing thoughts, joining discussions, and connecting with a community while maintaining privacy. Its listed stack is React and Vite.",
    focus: "Community participation with privacy as part of the experience.",
    notes: [
      {
        title: "Start with a thought",
        body: "The freedom wall supports anonymous thoughts with mood indicators and themes. A separate forum organizes longer discussions into topics such as technology, gaming, and general conversation.",
      },
      {
        title: "Make space for discussion",
        body: "Likes, comments, and replies turn individual posts into conversations. Profiles give signed-in users a way to choose a username and follow their activity.",
      },
      {
        title: "Participation needs moderation",
        body: "Firebase supports Google sign-in and anonymous guest access. Reporting tools and an admin dashboard sit alongside the posting experience so content and users can be managed.",
      },
    ],
  },
  TypeGlow: {
    slug: "typeglow",
    category: "Interaction · Learning tool",
    tagline: "Find your typing rhythm.",
    accent: "lime",
    overview:
      "TypeGlow is an interactive typing practice tool for improving speed and accuracy. Real-time feedback and a light-up keyboard interface make each practice session visible.",
    focus: "A direct connection between a keystroke and its feedback.",
    notes: [
      {
        title: "Feedback as you type",
        body: "Real-time feedback lets a person follow their performance during practice instead of waiting until the session ends.",
      },
      {
        title: "A keyboard that responds",
        body: "The light-up keyboard connects the physical act of typing with a visual response on screen.",
      },
      {
        title: "Built with the platform",
        body: "The original portfolio lists HTML, CSS, and JavaScript. The interaction centers on three connected pieces: the practice text, the feedback, and the keyboard visualization.",
      },
    ],
  },
  Anisekai: {
    slug: "anisekai",
    category: "Mobile · Interface design",
    tagline: "An anime world, in your pocket.",
    accent: "lavender",
    overview:
      "Anisekai is an anime-inspired mobile application built with React Native, Expo Router, and TypeScript. The project focuses on an immersive anime-themed interface.",
    focus:
      "Translating an anime-inspired visual world into a mobile experience.",
    notes: [
      {
        title: "Designed for a smaller screen",
        body: "An anime-inspired presentation frames a focused mobile authentication interface. The documented flow has two screens: login and registration.",
      },
      {
        title: "Routes through Expo",
        body: "Expo Router connects the login and registration screens. React Native provides the shared foundation for the mobile interface.",
      },
      {
        title: "The everyday details",
        body: "Login pairs username and password fields with a route to registration. Registration adds email and mobile fields, with a link back to the login screen.",
      },
    ],
  },
  "AO Object Detector": {
    slug: "ao-object-detector",
    category: "Computer vision · Desktop tool",
    tagline: "Seeing the screen differently.",
    accent: "mint",
    overview:
      "AO Object Detector is a Python application for real-time object detection using Ultralytics YOLO. It includes a Tkinter graphical interface and multi-monitor selection.",
    focus: "Putting a real-time detection workflow behind a desktop interface.",
    notes: [
      {
        title: "Detection in real time",
        body: "The application captures a screen feed with mss and runs Ultralytics YOLO over it. Annotated results appear in the desktop window as detection runs.",
      },
      {
        title: "A desktop control surface",
        body: "Tkinter wraps the Python workflow with monitor selection and Start Capture / Stop controls. That gives the detection loop an explicit beginning and end.",
      },
      {
        title: "Choose the right screen",
        body: "Multi-monitor selection is an explicit feature. It gives the workflow a way to target a display in a multi-screen setup.",
      },
    ],
  },
};

const originalProjects = CV.projects.map((project) => {
  const notes = editorial[project.name];
  if (!notes)
    throw new Error(
      `Add project notes for "${project.name}" in src/data/projects.ts.`,
    );
  return { ...project, ...notes };
});
export type Project = ProjectNotes & {
  name: string;
  description: string;
  stack: Record<string, string | undefined>;
  github?: string;
  url?: string;
  kind: string;
  status?: string;
  media: ProjectMedia[];
};
const legacyKinds: Record<string, string> = {
  "coral-vision": "ai",
  "ao-object-detector": "ai",
  anisekai: "mobile",
};
export const projects: Project[] = [
  ...additionalProjects,
  ...originalProjects,
].map((project) => ({
  ...project,
  kind: "kind" in project ? project.kind : (legacyKinds[project.slug] ?? "web"),
  media: projectMedia[project.slug] ?? [],
  ...(project.slug === "typeglow"
    ? {
        stack: {
          Svelte: "simple-icons:svelte",
          TypeScript: "simple-icons:typescript",
          Firebase: "simple-icons:firebase",
          "Tailwind CSS": "simple-icons:tailwindcss",
        },
        notes: [
          {
            title: "Feedback at the point of practice",
            body: "The typing interface combines practice text with immediate feedback and a keyboard visualization. The current public site begins with difficulty choices.",
          },
          {
            title: "A current stack, an earlier iteration",
            body: "The current repository uses SvelteKit, TypeScript, Firebase, and Tailwind CSS. An earlier HTML, CSS, and JavaScript implementation remains in the legacy directory.",
          },
          {
            title: "A focused interaction",
            body: "The project keeps the relationship between a keystroke, the text, and its feedback at the center of the experience.",
          },
        ],
      }
    : {}),
}));
const featuredNames = ["LAFINA", "BlockTheSlop", "ReviewTayo", "TypeGlow"];
export const featuredProjects = featuredNames.map(
  (name) => projects.find((project) => project.name === name)!,
);
export const otherProjects = projects.filter(
  (project) => !featuredProjects.includes(project),
);
