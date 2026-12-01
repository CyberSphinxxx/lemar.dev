import type { APIRoute } from "astro";
import { getPublishedPosts } from "../../lib/blog";
const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
export const GET: APIRoute = async ({ site, url }) => {
  const base = site ?? new URL(url.origin);
  const posts = await getPublishedPosts();
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Lemar Gonzales — Field notes</title><link>${escape(new URL("/blog/", base).href)}</link><description>Project stories and things learned along the way.</description><language>en-ph</language>${posts.map((post) => `<item><title>${escape(post.data.title)}</title><link>${escape(new URL(`/blog/${post.slug}/`, base).href)}</link><guid>${escape(new URL(`/blog/${post.slug}/`, base).href)}</guid><description>${escape(post.data.description)}</description><pubDate>${post.data.pubDate.toUTCString()}</pubDate>${post.data.tags.map((tag) => `<category>${escape(tag)}</category>`).join("")}</item>`).join("")}</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
