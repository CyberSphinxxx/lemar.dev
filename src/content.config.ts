import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1).max(140),
    description: z.string().min(1).max(300),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .optional(),
    tags: z.array(z.string().min(1)).default([]),
    draft: z.boolean().default(true),
    source: z
      .object({
        url: z.string().url(),
        label: z.string().default("Original post"),
      })
      .optional(),
    cover: z
      .object({
        src: z.string(),
        alt: z.string().min(1),
        width: z.number().positive().optional(),
        height: z.number().positive().optional(),
        caption: z.string().optional(),
      })
      .optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string().min(1),
          width: z.number().positive().optional(),
          height: z.number().positive().optional(),
          caption: z.string().optional(),
        }),
      )
      .default([]),
  }),
});
export const collections = { blog };
