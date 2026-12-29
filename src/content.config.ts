// Project portfolio. One YAML file per project in src/content/projects/.
// Shared technical data is written once; texts are written per language under `text`.
// A project is published in a language only if `text` has that language.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { projectCategories, blogCategories } from './data/categories';

const localizedText = z.object({
  title: z.string(),
  summary: z.string(),                       // one or two sentences for the card
  overview: z.string(),                      // project overview
  requirements: z.array(z.string()).default([]),
  approach: z.string().nullish(),           // engineering approach
  scope: z.array(z.string()).default([]),    // scope of work
  location: z.string().nullish(),           // e.g. "Graz, Austria"
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/projects' }),
  schema: z.object({
    // Excluded from every production build. Use for drafts and the development example.
    draft: z.boolean().default(false),
    example: z.boolean().default(false),
    code: z.string().nullish(),             // project ID shown on the card, e.g. "P-2027-01"
    category: z.enum(projectCategories),
    year: z.number().int().nullish(),
    order: z.number().default(0),            // higher numbers appear first
    technologies: z.array(z.string()).default([]),
    cover: z.string().nullish(),            // path under public/, e.g. "projects/my-slug/cover.jpg"
    gallery: z.array(z.object({
      src: z.string(),
      caption: z.object({ hr: z.string().nullish(), de: z.string().nullish(), en: z.string().nullish() }).default({}),
    })).default([]),
    // Only fields that are filled in are shown on the page.
    specs: z.object({
      ratedCurrent: z.string().nullish(),
      voltage: z.string().nullish(),
      controlSystem: z.string().nullish(),
      plcType: z.string().nullish(),
      software: z.string().nullish(),
    }).default({}),
    relatedServices: z.array(z.enum(projectCategories)).default([]),
    // Service pages that list this project under "Projects in this area" (defaults to the category).
    services: z.array(z.enum(['bms', 'ind', 'knx', 'eplan', 'pwr', 'ats', 'pfc', 'relay'])).default([]),
    text: z.object({ hr: localizedText.optional(), de: localizedText.optional(), en: localizedText.optional() }),
  }),
});

// ---------- Blog ----------
// One folder per article: src/content/blog/<slug>/
//   meta.yaml  shared data (category, dates, author, cover, related services)
//   hr.md, de.md, en.md  the text per language (title, description, keywords + Markdown body)
// An article is published in a language only if that language file exists.

const blogMeta = defineCollection({
  loader: glob({ pattern: '*/meta.{yaml,yml}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    draft: z.boolean().default(false),
    example: z.boolean().default(false),
    number: z.string().nullish(),               // document number on the card, e.g. "DOK-012"
    category: z.enum(blogCategories),
    published: z.coerce.date(),
    updated: z.coerce.date().nullish(),
    author: z.enum(['darko']).nullish(), // leave empty for company articles
    cover: image().nullish(),                    // relative path, e.g. ./cover.jpg (optimized at build)
    relatedServices: z.array(z.enum([...projectCategories, 'training'])).default([]),
  }),
});

const blogText = defineCollection({
  loader: glob({ pattern: '*/{hr,de,en}.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),                     // meta description and card text, about 150 characters
    keywords: z.array(z.string()).default([]),   // used by the on-site search, not as meta keywords
    slug: z.string().nullish(),                  // optional translated URL slug, defaults to the folder name
    coverAlt: z.string().nullish(),
  }),
});

export const collections = { projects, blogMeta, blogText };
