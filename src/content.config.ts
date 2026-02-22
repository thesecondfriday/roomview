import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      "furniture-fit",
      "ar-comparison",
      "pinterest-trends",
      "buying-guides",
    ]),
    canonical: z.string().url().optional(),
  }),
});

export const collections = { blog };
