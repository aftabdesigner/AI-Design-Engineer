/** Front-matter exported as `meta` from every case study in src/content/work/*.mdx. */
export type WorkMeta = {
  title: string;
  /** One sentence: what the product is and what the design solved. */
  summary: string;
  year: number;
  platform: 'Android' | 'iOS' | 'iOS & Android' | 'Web';
  role: string;
  company?: string;
  cover: { src: string; alt: string };
  /**
   * The single outcome shown on the card. Must be verifiable:
   * a public store figure, a measured result, or an honest status.
   */
  outcome?: { value: string; label: string };
  /** Lower numbers come first on the homepage. */
  order: number;
  featured: boolean;
};

export type WorkEntry = WorkMeta & { slug: string };
