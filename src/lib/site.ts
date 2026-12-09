/** Site-wide facts. Every number here must be verifiable — see the source notes. */
export const site = {
  name: 'Aftab Ahmad',
  title: 'AI Design Engineer',
  location: 'Lahore, Pakistan',
  timezone: 'UTC+5',
  email: 'Aftabahmad.uiux@gmail.com',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  /** Public repo of this site. Leave empty until the repo is public; the link stays hidden. */
  sourceRepo: '',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aftab-designer-pk' },
    { label: 'Dribbble', href: 'https://dribbble.com/Aftab_Designer_PK' },
  ],
  proof: [
    // Sum of public Google Play listings for apps I designed, checked Nov 3, 2026.
    { value: '11M+', label: 'Google Play downloads' },
    // Résumé scope: apps designed or contributed to at Terafort and before.
    { value: '65+', label: 'mobile apps designed' },
    // Sep 2017 → today.
    { value: '6+', label: 'years in product design' },
  ],
} as const;

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;
