import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { parse } from "parse5";

const root = path.resolve("dist");
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const target = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  }))).flat();
}
function nodes(node) {
  return [node, ...(node.childNodes ?? []).flatMap(nodes)];
}
const files = (await walk(root)).filter((file) => file.endsWith(".html"));
const documents = new Map();
for (const file of files) {
  const tree = nodes(parse(await readFile(file, "utf8")));
  const ids = tree.flatMap((node) => (node.attrs ?? []).filter((attr) => attr.name === "id").map((attr) => attr.value));
  assert.equal(new Set(ids).size, ids.length, `Duplicate id: ${file}`);
  assert.equal(tree.filter((node) => node.tagName === "h1").length, 1, `Expected one h1: ${file}`);
  for (const node of tree.filter((node) => node.tagName === "img")) {
    assert.ok(node.attrs.some((attr) => attr.name === "alt"), `Missing image alt: ${file}`);
  }
  documents.set(file, { tree, ids });
}
let checked = 0;
for (const [file, { tree }] of documents) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  const page = new URL(relative.endsWith("index.html") ? relative.slice(0, -10) : relative, "https://portfolio.test/");
  for (const node of tree) {
    for (const attr of node.attrs ?? []) {
      if (!["href", "src"].includes(attr.name) || !attr.value || attr.value.startsWith("data:")) continue;
      const url = new URL(attr.value, page);
      if (url.origin !== page.origin || !["http:", "https:"].includes(url.protocol)) continue;
      let target = path.join(root, decodeURIComponent(url.pathname));
      let info;
      try { info = await stat(target); } catch { assert.fail(`Missing ${attr.value} in ${relative}`); }
      if (info.isDirectory()) target = path.join(target, "index.html");
      assert.ok((await stat(target)).isFile(), `Missing route: ${attr.value}`);
      if (url.hash && documents.has(target)) {
        assert.ok(documents.get(target).ids.includes(decodeURIComponent(url.hash.slice(1))), `Missing fragment ${attr.value} in ${relative}`);
      }
      checked++;
    }
  }
}
assert.deepEqual(JSON.parse(await readFile(path.join(root, "resume.json"), "utf8")), JSON.parse(await readFile("cv.json", "utf8")));
console.log(`Verified ${files.length} HTML pages, ${checked} local links/assets, unique ids, main headings, image alternatives, and résumé source consistency.`);
