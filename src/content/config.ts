import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const site = defineCollection({
  loader: file('./src/content/site.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    motto: z.string(),
    tagline: z.string(),
    phone: z.string(),
    phoneDisplay: z.string(),
    email: z.string().email(),
    facebookUrl: z.string().url(),
    formspreeEndpoint: z.string().url(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const navigation = defineCollection({
  loader: file('./src/content/navigation.json'),
  schema: z.object({
    id: z.string(),
    links: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    ),
  }),
});

const academicLevels = defineCollection({
  loader: file('./src/content/academic-levels.json'),
  schema: z.object({
    id: z.string(),
    badge: z.string(),
    title: z.string(),
    description: z.string(),
    bullets: z.array(z.string()),
    icon: z.string(),
    ctaLabel: z.string(),
    ctaValue: z.string(),
    featured: z.boolean().default(false),
  }),
});

const activities = defineCollection({
  loader: file('./src/content/activities.json'),
  schema: z.object({
    id: z.string(),
    icon: z.string(),
    title: z.string(),
    description: z.string(),
    wide: z.boolean().default(false),
  }),
});

const whyChooseUs = defineCollection({
  loader: file('./src/content/why-choose-us.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
  }),
});

const privacyNotice = defineCollection({
  loader: file('./src/content/privacy-notice.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    lastUpdated: z.string(),
    sections: z.array(
      z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
      })
    ),
  }),
});

export const collections = {
  site,
  navigation,
  academicLevels,
  activities,
  whyChooseUs,
  privacyNotice,
};