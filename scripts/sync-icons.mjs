import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const packs = Object.fromEntries(
  ["ri", "simple-icons", "mdi"].map((name) => [
    name,
    require(`@iconify-json/${name}/icons.json`),
  ]),
);
const names = new Set();
function scan(directory) {
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name);
    if (item.isDirectory()) {
      if (!["sections", "contextCursor"].includes(item.name)) scan(file);
    } else if (/\.(astro|ts)$/.test(file)) {
      const content = readFileSync(file, "utf8");
      for (const match of content.matchAll(
        /(?:ri|simple-icons|mdi):[a-z0-9-]+/g,
      ))
        names.add(match[0]);
    }
  }
}
scan("src");
const cv = JSON.parse(readFileSync("cv.json", "utf8"));
for (const tool of cv.skills) names.add(tool.icon);
for (const profile of cv.basics.profiles) names.add(profile.icon);
for (const project of cv.projects)
  for (const icon of Object.values(project.stack)) names.add(icon);
const icons = {};
for (const name of [...names].sort()) {
  const [prefix, key] = name.split(":");
  const pack = packs[prefix];
  const icon = pack?.icons[key];
  if (!icon) throw new Error(`Unknown icon: ${name}`);
  icons[name] = {
    body: icon.body,
    width: icon.width ?? pack.width ?? 24,
    height: icon.height ?? pack.height ?? 24,
  };
}
writeFileSync("src/data/ui-icons.json", JSON.stringify(icons));
console.log(`Prepared ${names.size} local SVG icons.`);
