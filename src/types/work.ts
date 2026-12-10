/** A number shown on a case study. Real data only: name where it came from. */
export type Stat = {
  value: string;
  label: string;
  /** Where the figure comes from, e.g. 'Google Play listing, Nov 2026'. */
  source: string;
};

/** Front-matter exported as `meta` from every case study in src/content/work/*.mdx. */
export type WorkMeta = {
  title: string;
  /** One sentence: what the product is and what the design solved. */
  summary: string;
  /**
   * The card title: what the work achieved, in a few words, with the app name shown under it.
   * Same honesty rule as outcome: only facts the case study backs up.
   */
  headline?: string;
  year: number;
  platform: 'Android' | 'iOS' | 'iOS & Android' | 'Web';
  role: string;
  company?: string;
  tools: string[];
  cover: { src: string; alt: string };
  /**
   * Three flat app screens for the shared cover style (ScreenCover). When set, they
   * replace `cover` on cards and the case-study hero; `cover` stays for social images.
   */
  screens?: { src: string; alt: string }[];
  /**
   * The single outcome shown on the card. Must be verifiable:
   * a public store figure, a measured result, or an honest status.
   */
  outcome?: { value: string; label: string };
  /** Headline numbers on the case study. */
  stats?: Stat[];
  /** Short status when there are no public numbers yet, e.g. 'In development at Terafort'. */
  status?: string;
  /** Public store listing, shown as proof the app is live. */
  store?: string;
  /** Lower numbers come first. */
  order: number;
  featured: boolean;
};

export type WorkEntry = WorkMeta & { slug: string };
