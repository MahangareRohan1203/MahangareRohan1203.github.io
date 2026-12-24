// Loads and checks content/site.json. A typo or a missing image stops the build with a clear message.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import raw from '../content/site.json';

const files = import.meta.glob<ImageMetadata>('../content/images/**/*.{png,jpg,jpeg,webp,avif,svg,gif}', { eager: true, import: 'default' });
const find = (name: string) => files[`../content/images/${name}`];

const text = z.string();
const image = text.refine((n) => !!find(n), { error: (i) => `image "${i.input}" was not found in content/images` });
const iconFile = (name: string) => join(process.cwd(), 'node_modules/@iconscout/unicons/svg/line', `${name}.svg`);
const icon = text.refine((n) => existsSync(iconFile(n)), { error: (i) => `icon "${i.input}" is not a Unicons line icon` });
const link = z.strictObject({ label: text, url: z.url() });
const titled = { title: text, subtitle: text };

const schema = z.strictObject({
  site: z.strictObject({ title: text, description: text, logo: text }),
  resumeUrl: z.url(),
  person: z.strictObject({ name: text, role: text, company: text, city: text, email: z.email(), phone: text, location: text, linkedin: z.url(), github: z.url() }),
  navigation: z.array(z.strictObject({ label: text, section: z.enum(['home', 'about', 'experience', 'skills', 'projects', 'contact']), icon })),
  home: z.strictObject({ title: text, typedStrings: z.array(text).min(1), description: text, photo: image, photoZoom: z.number().min(0.66).max(1.5).default(1), photoTop: z.number().min(-60).max(60).default(0), resumeButton: text }),
  about: z.strictObject({ ...titled, image, imageAlt: text, paragraphs: z.array(text), stats: z.array(z.strictObject({ icon, value: text, label: text })) }),
  experience: z.strictObject({
    ...titled, jobsHeading: text, educationHeading: text,
    jobs: z.array(z.strictObject({
      title: text, company: text, url: z.url(), logo: image.optional(), dates: text,
      work: z.array(z.strictObject({ heading: text.optional(), points: z.array(text), tech: text.optional() })),
    })),
    education: z.array(z.strictObject({ title: text, place: text, url: z.url(), logo: image.optional(), dates: text, note: text.optional() })),
  }),
  skills: z.strictObject({ ...titled, groups: z.array(z.strictObject({ name: text, items: z.array(z.strictObject({ name: text, image: image.optional(), icon: icon.optional() })) })) }),
  projects: z.strictObject({
    ...titled,
    items: z.array(z.strictObject({
      title: text, image: image.optional(), icon: icon.optional(), description: text, techStack: text, links: z.array(link),
      caseStudy: z.strictObject({
        slug: text.regex(/^[a-z0-9-]+$/, 'use lowercase letters, numbers and dashes'),
        intro: text,
        sections: z.array(z.strictObject({
          heading: text, text: text.optional(), image: image.optional(), imageAlt: text.optional(), caption: text.optional(),
          items: z.array(z.strictObject({ title: text, text })).optional(), points: z.array(text).optional(),
        })),
      }).optional(),
    })),
  }),
  contact: z.strictObject({ ...titled, formUrl: z.url(), button: text, successTitle: text, successMessage: text, errorTitle: text, errorMessage: text }),
});

const parsed = schema.safeParse(raw);
if (!parsed.success) throw new Error(`Problem in content/site.json:\n${z.prettifyError(parsed.error)}`);

export const content = parsed.data;
export const img = (name: string) => find(name)!;

export const iconSvg = (name: string) => readFileSync(iconFile(name), 'utf8').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '');

/** Escapes text and turns **word** into bold. */
export const rich = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
