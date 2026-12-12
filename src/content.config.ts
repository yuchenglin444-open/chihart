import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workSchema = z.object({
  src: z.string(),
  titleZh: z.string(),
  titleEn: z.string(),
  mediaZh: z.string().optional(),
  mediaEn: z.string().optional(),
  size: z.string().optional(),
  year: z.string().optional(),
  noteZh: z.string().optional(),
  noteEn: z.string().optional(),
  statementZh: z.string().optional(),
  statementEn: z.string().optional(),
});

const documentSchema = z.object({
  src: z.string(),
  titleZh: z.string(),
  titleEn: z.string(),
});

const documentSectionSchema = z.object({
  headingZh: z.string(),
  headingEn: z.string(),
  items: z.array(documentSchema).min(1),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    titleZh: z.string(),
    titleEn: z.string(),
    date: z.coerce.date(),
    summaryZh: z.string(),
    summaryEn: z.string(),
    image: z.string(),
    imageAltZh: z.string().optional(),
    imageAltEn: z.string().optional(),
    placeholder: z.boolean().default(true),
    linkZh: z.string().optional(),
    linkEn: z.string().optional(),
    linkLabelZh: z.string().optional(),
    linkLabelEn: z.string().optional(),
    bodyZh: z.string().optional(),
    bodyEn: z.string().optional(),
    facts: z.array(z.object({ zh: z.string(), en: z.string() })).optional(),
  }),
});

const members = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/members' }),
  schema: z.object({
    order: z.number().optional(),
    nameZh: z.string(),
    nameEn: z.string(),
    lineName: z.string(),
    titleZh: z.string(),
    titleEn: z.string(),
    bioZh: z.string(),
    bioEn: z.string(),
    educationZh: z.string(),
    educationEn: z.string(),
    awardsZh: z.string(),
    awardsEn: z.string(),
    exhibitionsZh: z.string(),
    exhibitionsEn: z.string(),
    contactZh: z.string(),
    contactEn: z.string(),
    portrait: z.string(),
    published: z.boolean().default(true),
    works: z.array(workSchema).default([]),
  }),
});

const exhibitions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/exhibitions' }),
  schema: z.object({
    titleZh: z.string(),
    titleEn: z.string(),
    status: z.enum(['current', 'past']),
    dateLabelZh: z.string(),
    dateLabelEn: z.string(),
    venueZh: z.string(),
    venueEn: z.string(),
    organizersZh: z.string(),
    organizersEn: z.string(),
    summaryZh: z.string(),
    summaryEn: z.string(),
    hero: z.string(),
    artworks: z.array(workSchema).default([]),
    documents: z.array(documentSectionSchema).default([]),
    startDate: z.coerce.date().optional(),
    poster: z.string().optional(),
    posterAltZh: z.string().optional(),
    posterAltEn: z.string().optional(),
    details: z
      .array(z.object({ labelZh: z.string(), labelEn: z.string(), valueZh: z.string(), valueEn: z.string() }))
      .default([]),
    artists: z.array(z.string()).default([]),
    relatedEventsZh: z.string(),
    relatedEventsEn: z.string(),
  }),
});

export const collections = { news, members, exhibitions };
