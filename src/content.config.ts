import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// "Field Notes" — Markdown posts in src/content/notes/*.md
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Optional interactive field-card checklist, rendered after the post.
    // Value is a key in src/data/checklists.ts.
    checklist: z.string().optional(),
    // Place the gallery just above the heading with this text instead of
    // after the whole post.
    galleryBefore: z.string().optional(),
    // Optional image slideshow. `src` is relative to src/assets/notes/.
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string().optional(),
          caption: z.string().optional(),
        })
      )
      .optional(),
  }),
});

// App pages at /work/<slug> — src/content/work/*.md. The matching home page
// card in src/data/projects.ts links here through its `page` field.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    // Image paths are relative to src/assets/work/.
    cover: z.string(),
    coverAlt: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string().url() })),
    demo: z.discriminatedUnion('type', [
      // A static build under public/, loaded into the page on click.
      z.object({
        type: z.literal('embed'),
        heading: z.string(),
        text: z.string(),
        href: z.string(),
        label: z.string(),
      }),
      // A live page somewhere else, with the gallery as a preview.
      z.object({
        type: z.literal('link'),
        heading: z.string(),
        text: z.string(),
        href: z.string().url(),
        label: z.string(),
      }),
      // Just the gallery.
      z.object({
        type: z.literal('gallery'),
        heading: z.string(),
        text: z.string(),
      }),
    ]),
    gallery: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
      .default([]),
  }),
});

export const collections = { notes, work };
