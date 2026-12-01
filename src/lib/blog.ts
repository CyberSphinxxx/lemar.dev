import { getCollection } from "astro:content";
import { selectPublishedPosts } from "./blog-policy";
export const BLOG_PAGE_SIZE = 6;

export async function getPublishedPosts() {
  const entries = await getCollection("blog");
  const all = entries.map((entry) => ({
    ...entry,
    slug: entry.data.slug ?? entry.id.replaceAll("/", "-"),
    minutes: Math.max(
      1,
      Math.ceil((entry.body ?? "").split(/\s+/).filter(Boolean).length / 220),
    ),
  }));
  return selectPublishedPosts(all);
}
export type BlogPost = Awaited<ReturnType<typeof getPublishedPosts>>[number];
export const postDate = (date: Date) =>
  new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(date);
