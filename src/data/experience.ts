import CV from "../../cv.json";

export const formatDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  });
type Group = {
  id: string;
  name: string;
  fullName: string;
  icon: string;
  period: string;
  context: string;
  roles: string[];
  achievements?: { title: string; description: string; url: string }[];
};
const groups: Group[] = [
  {
    id: "site",
    name: "SITE USTP CDO",
    fullName: "Society of Information Technology Enthusiast",
    icon: "ri:community-line",
    period: "2025 — Present",
    context: "Student technology leadership",
    roles: ["Technology Department Head", "Programmers Varsity (PROGVAR) Head"],
    achievements: [
      {
        title: "₱100,000 grant · LAFINA",
        description: "Our team secured a project grant for LAFINA.",
        url: "https://lnkd.in/p/gg9Ys5x2",
      },
      {
        title: "2nd place · Summit: U-IGNITE 2025",
        description: "Our project: Oro Invest Sphere.",
        url: "https://lnkd.in/p/guGywD4i",
      },
    ],
  },
  {
    id: "gdgoc",
    name: "GDGoC USTP",
    fullName: "Google Developers Group on Campus USTP",
    icon: "simple-icons:google",
    period: "2023 — Present",
    context: "Developer community",
    roles: [
      "Data Science Ambassador",
      "Information Technology Lead",
      "Information Technology Ambassador",
    ],
  },
  {
    id: "liceo",
    name: "Liceo de Cagayan University",
    fullName: "ICT research",
    icon: "ri:book-open-line",
    period: "2022",
    context: "Research & development",
    roles: ["Head Researcher"],
  },
  {
    id: "scouts",
    name: "Boy Scouts of the Philippines",
    fullName: "Community service & mentorship",
    icon: "ri:compass-3-line",
    period: "2018 — Present",
    context: "Community leadership",
    roles: ["Senior Crew Leader"],
  },
];
const summaries: Record<string, string> = {
  "Technology Department Head":
    "Coordinate SITE’s infrastructure, software initiatives, and technology resources.",
  "Programmers Varsity (PROGVAR) Head":
    "Guide student developers, technical practice, and project direction. Led the team that finished as first runner-up at the IEEE Smart Mobility Hackathon 2025.",
  "Information Technology Lead":
    "Supported community events, technical workshops, and project development through IT operations.",
  "Data Science Ambassador":
    "Now serving as Data Science Ambassador at GDGoC USTP.",
  "Information Technology Ambassador":
    "Connect students with the developer community and help organize technology events.",
  "Head Researcher":
    "Developed a Roblox-based virtual tour of the City Museum of Cagayan de Oro, recognized as a Top Performing Study in the ICT strand.",
  "Senior Crew Leader":
    "Mentor scouts, build teamwork, and lead community service initiatives.",
};
const details: Record<
  string,
  { responsibilities: string[]; achievement?: string }
> = {
  "Technology Department Head": {
    responsibilities: [
      "Maintain SITE’s technology infrastructure and resources.",
      "Coordinate technical needs for events with the executive team.",
      "Develop software for organizational operations and oversee software and data security.",
    ],
  },
  "Programmers Varsity (PROGVAR) Head": {
    responsibilities: [
      "Organize study sessions, workshops, and programming activities.",
      "Manage PROGVAR’s student developers and guide technology choices, coding standards, and project direction.",
    ],
    achievement:
      "Led the team that finished as first runner-up at the IEEE Smart Mobility Hackathon 2025 with Smart Unmanned Submersible Rover for Coral Health Monitoring.",
  },
  "Information Technology Lead": {
    responsibilities: [
      "Developed software for the community and maintained its technology infrastructure.",
      "Oversaw software and data security, and shared technical knowledge through community activities.",
    ],
  },
  "Information Technology Ambassador": {
    responsibilities: [
      "Connect students with GDGoC and promote developer technologies on campus.",
      "Help organize technology events and workshops.",
    ],
  },
  "Head Researcher": {
    responsibilities: [
      "Built a 3D virtual tour of the City Museum of Cagayan de Oro with Roblox Studio and Lua.",
    ],
    achievement:
      "Recognized as a Top Performing Study among ICT strand projects for technical implementation and research quality.",
  },
  "Senior Crew Leader": {
    responsibilities: [
      "Mentor scouts and develop teamwork and leadership through structured activities.",
      "Lead community service initiatives and scouting projects.",
    ],
  },
};
export const experienceGroups = groups.map((group) => ({
  ...group,
  roles: group.roles.map((position) => {
    const role = CV.work.find((entry) => entry.position === position);
    if (!role) throw new Error(`Missing résumé role: ${position}`);
    return {
      ...role,
      ...(details[position] ?? {}),
      narrative: summaries[position] ?? role.summary,
    };
  }),
}));
