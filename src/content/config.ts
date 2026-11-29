import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const locale = z.enum(['hr', 'en']);

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    locale,
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    category: z.enum(['science', 'phd-guide', 'industry', 'news']),
    coverImage: z.string(),
    youtubeId: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    locale,
    title: z.string(),
    description: z.string(),
    eventDate: z.coerce.date(),
    location: z.string(),
    series: z.enum(['science-at-home', 'academic-chats', 'workshop', 'roundtable', 'other']),
    registrationUrl: z.string().optional(),
    youtubeId: z.string().optional(),
    coverImage: z.string(),
  }),
});

const initiatives = defineCollection({
  loader: glob({ base: './src/content/initiatives', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    locale,
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    status: z.enum(['active', 'annual', 'completed']),
    externalUrl: z.string().optional(),
    coverImage: z.string(),
    order: z.number().int(),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    locale,
    section: z.enum(['home', 'about', 'join']),
    title: z.string(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    lead: z.string().optional(),
    primaryCtaLabel: z.string().optional(),
    primaryCtaUrl: z.string().optional(),
    secondaryCtaLabel: z.string().optional(),
    secondaryCtaUrl: z.string().optional(),
    missionTitle: z.string().optional(),
    missionLead: z.string().optional(),
    contactEmail: z.string().optional(),
    workingGroups: z
      .array(z.object({ title: z.string(), description: z.string() }))
      .default([]),
    team: z.array(z.object({ name: z.string(), role: z.string(), bio: z.string().optional() })).default([]),
  }),
});

export const collections = { blog, events, initiatives, pages };
