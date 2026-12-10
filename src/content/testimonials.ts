/**
 * Quotes from people I have worked with. All are already public on my previous
 * portfolio with their names; do not add one without the person's OK.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  relation: 'Manager' | 'Colleague' | 'Client';
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I managed Aftab for a few years and he was the designer I didn't have to chase. He owned his projects from research to handoff, pushed back when something didn't make sense for users, and backed it up with tests instead of opinions. He also made time to help the junior designers, which says a lot about him.",
    name: 'M. Yasir',
    role: 'Head of Product',
    company: 'Terafort Limited',
    relation: 'Manager',
  },
  {
    quote:
      "As a developer, I love getting files from Aftab. Everything is named properly, every state is designed, and if something is unclear he'll jump on a quick call instead of leaving me guessing.",
    name: 'Abdul Basit',
    role: 'Android Developer',
    company: 'Terafort Limited',
    relation: 'Colleague',
  },
  {
    quote:
      'Our coin scanner had all the features but people kept getting stuck on the first scan. Aftab simplified the camera flow and the results screen, and it just clicked for users.',
    name: 'Awais Sadeeq',
    role: 'Owner, Coinify Coin Scanner',
    relation: 'Client',
  },
];

/** Companies and clients, shown as plain names. */
export const workedWith = ['Terafort', 'The Knights', 'TeraBit', 'Awais Sadeeq', 'M. Sajawal'];
