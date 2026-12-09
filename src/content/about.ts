import type { Experience, SkillGroup } from '@/types/about';

export const intro = [
  'Six years designing mobile apps. Lead Designer at Terafort.',
  'Now I take designs past the handoff and into code. This site is one of them.',
];

export const experience: Experience[] = [
  {
    period: 'Mar 2021 — Present',
    role: 'Lead Designer',
    company: 'Terafort (Private) Limited',
    location: 'Lahore, PK',
    points: [
      'Joined as Associate UI/UX Designer and grew to Senior UI/UX Designer, then Lead Designer, on the Apps team.',
      'Lead design for mobile apps and websites, from the brief through research, flows, UI, prototypes, testing and developer handoff.',
      'Guide a team of three designers through task planning, design reviews and feedback.',
      'Build and maintain shared Figma design systems, and deliver Lottie animations for apps like AI Beauty Camera and AI Voice Changer.',
      'Review implemented screens and animations with developers so what ships matches the design.',
      'Design AI templates and write their prompts for AI photo apps, plus ASO and Play Store graphics.',
    ],
  },
  {
    period: '2021 — Present',
    role: 'Freelance Product Designer',
    company: 'Independent',
    location: 'Remote',
    points: ['Design products end to end for startups and businesses: research, UI, prototypes and the handoff to developers.'],
  },
  {
    period: 'Sep 2017 — Oct 2018',
    role: 'Junior UI/UX & Graphic Designer',
    company: 'The Knights Limited',
    location: 'Lahore, PK',
    points: [
      'Designed interfaces for mobile apps, with wireframes, prototypes and mockups in Adobe XD and Figma.',
      'Worked closely with developers so the final build matched the design.',
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    title: 'Product design',
    level: 'Expert',
    items: ['Research & competitor analysis', 'User flows & IA', 'Wireframes & prototypes', 'High-fidelity UI', 'Design systems in Figma', 'Usability testing', 'Motion & Lottie'],
  },
  {
    title: 'Design engineering',
    level: 'Growing',
    items: ['HTML & CSS', 'React & Next.js', 'TypeScript', 'Tailwind CSS', 'Design tokens', 'Accessibility basics', 'Vercel'],
  },
  {
    title: 'AI in the workflow',
    level: 'Daily use',
    items: ['Claude Code & Cursor', 'Claude & ChatGPT for research', 'AI image templates & prompts', 'AI-assisted store creatives'],
  },
];

export const education = [
  { period: '2023 — 2026', title: 'ADP, Web Design & Development', place: 'Virtual University of Pakistan' },
  { period: '2018 — 2020', title: 'Art Studies (General)', place: 'Punjab College, Kasur' },
];

export const languages = ['Urdu (native)', 'Punjabi (native)', 'English (conversational)'];
