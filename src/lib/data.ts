import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { z } from 'zod';

const CONTENT_DIR = path.resolve(process.cwd(), 'content');

const BilingualTextSchema = z.object({
  en: z.string(),
  zh: z.string(),
});

const ProfileSchema = z.object({
  siteTitle: BilingualTextSchema,
  tagline: BilingualTextSchema,
  name: BilingualTextSchema,
  highlightAuthor: z.string(),
  role: BilingualTextSchema,
  affiliation: z.object({
    en: z.string(),
    zh: z.string(),
    url: z.string().url().optional(),
  }),
  location: BilingualTextSchema,
  avatar: z.string(),
  researchInterests: z.object({
    en: z.array(z.string()),
    zh: z.array(z.string()),
  }),
  links: z.object({
    email: z.string().optional(),
    googleScholar: z.string().url().optional(),
    github: z.string().url().optional(),
    wechat: z.string().optional(),
    orcid: z.string().url().optional(),
    twitter: z.string().url().optional(),
    cvPdf: z.string().optional(),
  }),
  bio: BilingualTextSchema,
});

const NewsItemSchema = z.object({
  date: z.string(),
  en: z.string(),
  zh: z.string(),
});

const PublicationSchema = z.object({
  title: z.string(),
  authors: z.array(z.string()),
  venue: z.string(),
  tier: z.string().optional(),
  year: z.number().int(),
  status: z.enum(['published', 'preprint']).default('published'),
  links: z
    .object({
      arxiv: z.string().url().optional(),
      paper: z.string().url().optional(),
      pdf: z.string().optional(),
      code: z.string().url().optional(),
      project: z.string().url().optional(),
      slides: z.string().url().optional(),
    })
    .default({}),
});

const CvSchema = z.object({
  education: z.array(
    z.object({
      period: z.string(),
      institution: BilingualTextSchema,
      detail: BilingualTextSchema,
    }),
  ),
  experience: z.array(
    z.object({
      period: z.string(),
      role: BilingualTextSchema,
      organization: BilingualTextSchema,
      location: BilingualTextSchema,
    }),
  ),
  services: z.object({
    conferenceReviewer: z.array(z.string()),
    journalReviewer: z.array(z.string()),
  }),
  honors: z.array(
    z.object({
      date: z.string(),
      en: z.string(),
      zh: z.string(),
    }),
  ),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type NewsItem = z.infer<typeof NewsItemSchema>;
export type Publication = z.infer<typeof PublicationSchema>;
export type CvData = z.infer<typeof CvSchema>;

function loadYaml<T>(filename: string, schema: z.ZodType<T, z.ZodTypeDef, unknown>): T {
  const fullPath = path.join(CONTENT_DIR, filename);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  const parsed = yaml.load(raw);
  return schema.parse(parsed);
}

export function getProfile(): Profile {
  return loadYaml('profile.yaml', ProfileSchema);
}

export function getNews(): NewsItem[] {
  return loadYaml('news.yaml', z.array(NewsItemSchema));
}

export function getPublications(): Publication[] {
  return loadYaml('publications.yaml', z.array(PublicationSchema));
}

export function getCv(): CvData {
  return loadYaml('cv.yaml', CvSchema);
}
