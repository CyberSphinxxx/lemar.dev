import { test } from "node:test";
import assert from "node:assert/strict";
import { selectPublishedPosts } from "../src/lib/blog-policy.ts";

const now = Date.parse("2026-11-30T12:00:00Z");
const entry = (slug, date, draft = false) => ({
  slug,
  data: { draft, pubDate: new Date(date) },
});

test("a dated draft never appears in published posts", () => {
  const result = selectPublishedPosts(
    [
      entry("private-draft", "2025-01-01", true),
      entry("published", "2026-11-01"),
    ],
    now,
  );
  assert.deepEqual(
    result.map((post) => post.slug),
    ["published"],
  );
});
test("future entries stay unpublished until their date, including the boundary", () => {
  const posts = [entry("scheduled", "2026-12-01T00:00:00Z")];
  assert.equal(selectPublishedPosts(posts, now).length, 0);
  assert.equal(
    selectPublishedPosts(posts, Date.parse("2026-12-01T00:00:00Z")).length,
    1,
  );
});
test("duplicate slugs are rejected even when one entry is a draft", () => {
  assert.throws(
    () =>
      selectPublishedPosts(
        [entry("same", "2026-01-01"), entry("same", "2026-02-01", true)],
        now,
      ),
    /Duplicate blog slug/,
  );
});
test("newest-first ordering has a stable tie-breaker and leaves source order intact", () => {
  const input = [
    entry("z", "2026-11-01"),
    entry("old", "2025-01-01"),
    entry("a", "2026-11-01"),
  ];
  assert.deepEqual(
    selectPublishedPosts(input, now).map((post) => post.slug),
    ["a", "z", "old"],
  );
  assert.deepEqual(
    input.map((post) => post.slug),
    ["z", "old", "a"],
  );
});
test("an empty notebook returns an empty collection", () => {
  assert.deepEqual(selectPublishedPosts([], now), []);
});
