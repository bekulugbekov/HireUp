import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { findDiscriminatoryWording } from './lib/neutral.ts';

const neutral = z.string().trim().min(1).superRefine((value, ctx) => {
  for (const { kind, text } of findDiscriminatoryWording(value)) {
    ctx.addIssue({ code: 'custom', message: `"${text}" mentions ${kind}, which adverts must not do` });
  }
});

const text = z.strictObject({
  title: neutral,
  summary: neutral,
  tasks: z.array(neutral).min(1),
  requirements: z.array(neutral).min(1),
  offer: z.array(neutral).min(1),
});

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

// strictObject: any extra field (gender, age, nationality, ...) fails the build.
const jobs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/jobs' }),
  schema: z.strictObject({
    /** Example advert: labelled as such, and left out once config.draft is false. */
    sample: z.boolean().default(false),
    published: z.boolean().default(true),
    datePosted: day,
    validThrough: day,
    trade: z.enum(['painting', 'renovation']),
    city: neutral,
    /** null = as soon as possible */
    start: day.nullable(),
    openings: z.number().int().positive(),
    hoursPerWeek: z.number().positive().max(48),
    /** Gross EUR per hour */
    pay: z.strictObject({ min: z.number().positive(), max: z.number().positive() })
      .refine((p) => p.max >= p.min, 'pay.max is below pay.min'),
    housing: z.enum(['provided', 'help', 'none']),
    text: z.strictObject({ pl: text, ru: text, uz: text, de: text, en: text }),
  }),
});

export const collections = { jobs };
