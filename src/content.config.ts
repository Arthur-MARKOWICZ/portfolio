import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Texto traduzível: PT obrigatório (idioma padrão), EN opcional com fallback para PT.
const t = z.object({ pt: z.string().min(1), en: z.string().min(1).optional() });
const image = z.object({ src: z.string().startsWith('/'), alt: t });
const url = z.string().url();

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z
    .object({
      order: z.number().int(),
      kind: z.enum(['app', 'infra']).default('app'),
      visibility: z.enum(['public', 'private', 'login']),
      name: z.string().min(1),
      tagline: t,
      status: t.optional(),
      year: z.number().int(),
      stack: z.array(z.string().min(1)).min(1),
      repoUrl: url.optional(),
      liveUrl: url.optional(),
      problem: t.optional(),
      decision: t.optional(),
      result: t.optional(),
      screenshots: z.array(image).default([]),
    })
    .superRefine((p, ctx) => {
      const hasLink = p.repoUrl || p.liveUrl;
      if (p.kind === 'infra' && hasLink)
        ctx.addIssue({ code: 'custom', message: 'projeto de infraestrutura não pode ter link' });
      if (p.visibility !== 'public' && hasLink)
        ctx.addIssue({ code: 'custom', message: 'projeto privado ou com login não pode ter link' });
      if (p.kind === 'app' && !(p.problem && p.decision && p.result))
        ctx.addIssue({ code: 'custom', message: 'projeto exige problem, decision e result' });
    }),
});

const courses = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/courses' }),
  schema: z.object({
    title: z.string().min(1),
    institution: z.string().min(1),
    year: z.number().int(),
    takeaway: t,
    featured: z.boolean().default(false),
    certificateUrl: url.optional(),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/books' }),
  schema: z.object({
    order: z.number().int(),
    title: z.string().min(1),
    author: z.string().min(1),
    cover: image,
    takeaway: t,
    review: t.optional(),
  }),
});

export const collections = { projects, courses, books };
