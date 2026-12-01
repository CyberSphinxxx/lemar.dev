import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = realpathSync(".");
const fixtures = path.resolve(root, "src/content/blog/__verification__");
if (
  !fixtures.startsWith(root + path.sep) ||
  path.basename(fixtures) !== "__verification__" ||
  existsSync(fixtures)
)
  throw new Error(
    "Verification fixture directory must be new and inside the checkout.",
  );
const output = mkdtempSync(path.join(root, ".design/blog-check-"));
if (!output.startsWith(path.join(root, ".design") + path.sep))
  throw new Error("Verification output must remain inside .design.");
mkdirSync(fixtures);
try {
  for (let i = 1; i <= 8; i++) {
    writeFileSync(
      path.join(fixtures, `post-${i}.md`),
      `---\ntitle: "Verification note ${i}"\nslug: blog-check-${i}\ndescription: "Temporary content integration fixture."\npubDate: 2026-11-${String(i).padStart(2, "0")}\ntags: [engineering]\ndraft: false\n---\n\n## A useful heading\n\nA temporary paragraph to verify rendered Markdown.\n\n### Another heading\n\n\`\`\`js\nconst answer = 42;\n\`\`\`\n`,
    );
  }
  writeFileSync(
    path.join(fixtures, "draft.md"),
    '---\ntitle: "Private fixture"\nslug: blog-check-draft\ndescription: "Must never publish."\npubDate: 2026-01-01\ndraft: true\n---\nPrivate draft.',
  );
  writeFileSync(
    path.join(fixtures, "scheduled.md"),
    '---\ntitle: "Future fixture"\nslug: blog-check-future\ndescription: "Must remain scheduled."\npubDate: 2099-01-01\ndraft: false\n---\nFuture post.',
  );
  const result = spawnSync(
    process.execPath,
    ["node_modules/astro/astro.js", "build", "--outDir", output],
    { encoding: "utf8", cwd: root, maxBuffer: 10 * 1024 * 1024 },
  );
  if (result.status !== 0) throw new Error(result.stdout + result.stderr);
  for (let i = 1; i <= 8; i++)
    assert.ok(existsSync(path.join(output, `blog/blog-check-${i}/index.html`)));
  assert.ok(existsSync(path.join(output, "blog/page/2/index.html")));
  assert.ok(!existsSync(path.join(output, "blog/page/1/index.html")));
  assert.ok(!existsSync(path.join(output, "blog/blog-check-draft/index.html")));
  assert.ok(
    !existsSync(path.join(output, "blog/blog-check-future/index.html")),
  );
  const rss = readFileSync(path.join(output, "blog/rss.xml"), "utf8");
  for (let i = 1; i <= 8; i++) assert.ok(rss.includes(`/blog/blog-check-${i}/`));
  assert.ok(
    !rss.includes("Private fixture") && !rss.includes("Future fixture"),
  );
  const article = readFileSync(
    path.join(output, "blog/blog-check-8/index.html"),
    "utf8",
  );
  assert.ok(
    article.includes("a-useful-heading") &&
      article.includes("Temporary content integration fixture."),
  );
  assert.ok(article.includes("Older note"));
  const index = readFileSync(path.join(output, "blog/index.html"), "utf8");
  assert.ok(index.includes("Older posts"));
  const second = readFileSync(
    path.join(output, "blog/page/2/index.html"),
    "utf8",
  );
  assert.ok(second.includes("Page 2 of "));
  const listings = [index, ...readdirSync(path.join(output, "blog/page")).map((page) => readFileSync(path.join(output, "blog/page", page, "index.html"), "utf8"))].join("\n");
  for (let i = 1; i <= 8; i++) assert.ok(listings.includes(`/blog/blog-check-${i}/`));
  console.log(
    "Blog integration passed: 8 rendered posts, pagination, article headings, neighbors, RSS, draft exclusion, and scheduled-post exclusion.",
  );
} finally {
  // Both resolved directories were checked above and created by this script.
  rmSync(fixtures, { recursive: true, force: true });
  rmSync(output, { recursive: true, force: true });
}
