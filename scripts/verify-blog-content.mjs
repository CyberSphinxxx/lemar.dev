import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "parse5";

const manifest = JSON.parse(
  await readFile(".design/linkedin-import-manifest.json", "utf8"),
);
const root = path.resolve("dist");
const descendants = (node) => [
  node,
  ...(node.childNodes ?? []).flatMap(descendants),
  ...(node.content ? descendants(node.content) : []),
];
const attr = (node, name) =>
  node.attrs?.find((item) => item.name === name)?.value;
const hasClass = (node, name) =>
  (attr(node, "class") ?? "").split(/\s+/).includes(name);
const content = (node) =>
  descendants(node)
    .filter((item) => item.nodeName === "#text")
    .map((item) => item.value)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
const archive = descendants(
  parse(await readFile(path.join(root, "blog/index.html"), "utf8")),
);
const template = archive.find(
  (node) =>
    node.tagName === "template" &&
    attr(node, "data-blog-archive") !== undefined,
);
assert.ok(template, "Blog search archive is missing.");
const cards = descendants(template).filter((node) =>
  hasClass(node, "blog-post-card"),
);
let preservedImages = 0;
const kinds = new Set();

for (const post of manifest) {
  const filename = path.join(root, "blog", post.slug, "index.html");
  const tree = descendants(parse(await readFile(filename, "utf8")));
  const main = tree.find((node) => node.tagName === "main");
  const nodes = descendants(main);
  const feature = nodes.find((node) => hasClass(node, "story-feature"));
  assert.ok(feature, "Missing visual brief: " + post.slug);
  kinds.add(attr(feature, "data-kind"));
  assert.equal(
    content(nodes.find((node) => node.tagName === "h1")),
    post.title,
  );
  assert.ok(
    nodes.some(
      (node) => node.tagName === "a" && attr(node, "href") === post.source,
    ),
    "Original source link lost: " + post.slug,
  );
  const date = nodes.find((node) => node.tagName === "time");
  assert.equal(
    new Date(attr(date, "datetime")).toISOString(),
    new Date(post.postedAt).toISOString(),
    "Posting date changed: " + post.slug,
  );

  const images = nodes
    .filter((node) => node.tagName === "img")
    .map((node) => attr(node, "src"));
  const expected = post.images.map((image) => image.src);
  assert.deepEqual(
    images,
    expected,
    "Original image sequence changed: " + post.slug,
  );
  preservedImages += images.length;
  assert.ok(
    nodes.some((node) => hasClass(node, "article-related")),
    "Missing related reading: " + post.slug,
  );

  const briefTitle = content(
    descendants(feature).find((node) => node.tagName === "h2"),
  );
  const card = cards.find((node) =>
    descendants(node).some(
      (child) =>
        child.tagName === "a" &&
        attr(child, "href") === "/blog/" + post.slug + "/",
    ),
  );
  assert.ok(card, "Search cannot find post: " + post.slug);
  assert.ok(
    attr(card, "data-blog-search")?.includes(briefTitle),
    "Visual brief missing from search: " + post.slug,
  );
}

const rss = await readFile(path.join(root, "blog/rss.xml"), "utf8");
for (const post of manifest)
  assert.ok(
    rss.includes("/blog/" + post.slug + "/"),
    "Missing RSS entry: " + post.slug,
  );
console.log(
  "Verified " +
    manifest.length +
    " expanded posts, " +
    preservedImages +
    " original images in order, source URLs, posting dates, " +
    kinds.size +
    " visual treatments, related reading, search indexing, and RSS inclusion.",
);
