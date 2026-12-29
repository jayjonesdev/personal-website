export type ProjectStatus = 'live' | 'in-development';

export interface Project {
  /** Catalog tag shown in the index gutter, e.g. "W·01". */
  tag: string;
  name: string;
  /** Short working-title note, if the name isn't final. */
  note?: string;
  blurb: string;
  /** Platforms this product reaches. */
  reach: string[];
  status: ProjectStatus;
  /** Only set when there's a genuinely live URL to send people to. */
  href?: string;
  /** Slug of the app's page in src/content/work/, if it has one. */
  page?: string;
}

export const projects: Project[] = [
  {
    tag: 'W·01',
    name: 'ProVinyl',
    blurb:
      'I was tired of how Discogs organized and displayed my records. So I built an app to log what I play, show off my setup, dig into the analytics and see what my friends have.',
    reach: ['iOS', 'Web'],
    status: 'live',
    href: 'https://provinyl.io',
    page: 'provinyl',
  },
  {
    tag: 'W·02',
    name: 'Dialed',
    blurb:
      'I wanted to stop storing my coffee tweaks in a notebook. Save your recipes, log your brews, keep track of your beans and gear, and share it all with your coffee friends.',
    reach: ['Web', 'iOS in the works'],
    status: 'live',
    href: 'https://app.dialinyour.coffee',
    page: 'dialed',
  },
  {
    tag: 'W·03',
    name: 'Sophun',
    blurb:
      'Helps people learn how to network by giving them challenges that build off of each other, plus a Circle to keep track of the people you meet and AI tools for the messages.',
    reach: ['iOS', 'Android', 'Web'],
    status: 'live',
    href: 'https://www.sophun.network',
    page: 'sophun',
  },
  {
    tag: 'W·04',
    name: 'Under the Hood',
    note: 'working title',
    blurb:
      'A garage companion for keeping a car healthy. Service and fuel logs, reminders by date or mileage, safety-recall checks, a document vault, and an AI “mechanic” that writes repair guides and explains dashboard lights.',
    reach: ['iOS', 'Web'],
    status: 'in-development',
  },
];

/** The engineering signature shared across every project above. */
export const commonThread =
  'A thread runs through all of these: a TypeScript backend, MongoDB — shipped in Docker to Render, with Cloudflare R2 for storage and AI features, behind native SwiftUI and React clients. One full-stack pattern, reused and refined across products.';
