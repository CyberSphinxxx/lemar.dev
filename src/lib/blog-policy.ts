export type PublishableEntry = {
  slug: string;
  data: { draft: boolean; pubDate: Date };
};

export function selectPublishedPosts<T extends PublishableEntry>(
  entries: T[],
  now = Date.now(),
): T[] {
  const slugs = new Set<string>();
  for (const entry of entries) {
    if (slugs.has(entry.slug))
      throw new Error(`Duplicate blog slug: ${entry.slug}`);
    slugs.add(entry.slug);
  }
  return entries
    .filter((entry) => !entry.data.draft && entry.data.pubDate.getTime() <= now)
    .sort(
      (a, b) =>
        b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
        a.slug.localeCompare(b.slug),
    );
}
