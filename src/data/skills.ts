import CV from "../../cv.json";

export type Tool = { name: string; icon: string; color: string; use: string };
const metadata: Record<string, { color: string; use: string }> = {
  React: { color: "#61dafb", use: "Interactive application interfaces" },
  TypeScript: { color: "#5c9de5", use: "Typed application logic" },
  Astro: { color: "#ff8865", use: "Content-led websites" },
  Python: { color: "#e6c65b", use: "Automation and computer vision" },
  Django: { color: "#79b69b", use: "Python web applications" },
  Firebase: { color: "#ffca5b", use: "Authentication and realtime data" },
  OpenCV: { color: "#94cb73", use: "Image processing and visual workflows" },
  Docker: { color: "#62b4ec", use: "Reproducible environments" },
  Git: { color: "#f88770", use: "Version control and collaboration" },
  Figma: { color: "#c4a1f9", use: "Interface design and prototyping" },
  MySQL: { color: "#80bdd0", use: "Relational data" },
  JavaScript: {
    color: "#e8d75d",
    use: "Browser interactions and application logic",
  },
};
const unique = CV.skills.filter(
  (skill, index, all) =>
    all.findIndex((other) => other.name === skill.name) === index,
);
const resolve = (name: string): Tool => {
  if (name === "Roblox Studio")
    return {
      name,
      icon: "simple-icons:robloxstudio",
      color: "#73b8ff",
      use: "3D experiences and Lua scripting",
    };
  const skill = unique.find((item) => item.name === name);
  if (!skill) throw new Error(`Unknown tool: ${name}`);
  return {
    name,
    icon: skill.icon,
    color: metadata[name]?.color ?? "#c2c6b9",
    use: metadata[name]?.use ?? skill.keywords.join(" · "),
  };
};
export const featuredTools = [
  "React",
  "TypeScript",
  "Astro",
  "Python",
  "Django",
  "Firebase",
  "OpenCV",
  "Docker",
  "Git",
  "Figma",
  "MySQL",
  "JavaScript",
].map(resolve);
export const skillGroups = [
  {
    name: "Web & interfaces",
    description: "From a small interaction to a full application.",
    names: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Astro",
      "React",
      "WordPress",
    ],
  },
  {
    name: "Backend & data",
    description: "Application logic, APIs, authentication, and storage.",
    names: [
      "Python",
      "Java",
      "PHP",
      "Laravel",
      "Django",
      "Firebase",
      "MySQL",
      "MongoDB",
    ],
  },
  {
    name: "Delivery & workflow",
    description: "The tools around the code that keep a project moving.",
    names: [
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Vite",
      "npm",
      "GitHub Actions",
      "Vercel",
      "Postman",
      "Notion",
      "VSCode",
      "PyCharm",
      "IntelliJ IDEA",
    ],
  },
  {
    name: "Design & media",
    description: "Interfaces, visual assets, motion, and 3D work.",
    names: ["Figma", "Photoshop", "Premiere Pro", "Blender"],
  },
  {
    name: "Games & systems",
    description: "Exploring beyond the browser.",
    names: [
      "C",
      "C++",
      "Arduino",
      "Roblox Studio",
      "Unity",
      "Unreal Engine",
      "Godot",
    ],
  },
].map((group) => ({ ...group, tools: group.names.map(resolve) }));
export const visionTools: Tool[] = [
  resolve("OpenCV"),
  {
    name: "YOLO",
    icon: "simple-icons:yolo",
    color: "#b5a4ef",
    use: "Real-time object detection",
  },
  {
    name: "Ollama",
    icon: "simple-icons:ollama",
    color: "#d9ddcf",
    use: "Running language models locally",
  },
  {
    name: "Whisper",
    icon: "ri:mic-line",
    color: "#8acbb5",
    use: "Speech transcription",
  },
];
