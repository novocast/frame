import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pageLayout: z.enum(["default", "article", "landing"]).optional(),
    sections: z
      .array(z.enum(["hero", "content", "services", "testimonials"]))
      .optional(),
    heroHeading: z.string().optional(),
    heroSubheading: z.string().optional(),
    ctaLabel: z.string().optional(),
    ctaLink: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    order: z.number().optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/testimonials" }),
  schema: z.object({
    author: z.string(),
    role: z.string().optional(),
    company: z.string().optional(),
    image: z.string().optional(),
    rating: z.number().optional(),
  }),
});

export const collections = { pages, services, testimonials };
