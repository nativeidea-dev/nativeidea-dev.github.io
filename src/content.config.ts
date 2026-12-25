import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    eyebrow: z.string().optional(),
    section: z.enum(["guides", "languages", "plugins", "contribute", "changelog"]).default("guides"),
    lang: z.enum(["en", "zh"]).optional(),
    order: z.number().optional(),
  }),
});

export const collections = { docs };
