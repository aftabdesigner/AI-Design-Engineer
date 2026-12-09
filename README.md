# Aftab Ahmad — Portfolio

Personal portfolio of Aftab Ahmad, AI Design Engineer. Designed and built in code with Next.js (App Router), strict TypeScript, Tailwind CSS v4 and MDX.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build
```

## Structure

```
src/
  app/                  routes: /, /work, /work/[slug], /about, /contact, api/contact,
                        sitemap, robots, Open Graph images, 404
  components/ui/        primitives: ButtonLink, CaseStudyCard, Icon, SectionHeading
  components/layout/    Header, Footer, theme script + toggle
  components/sections/  Hero, FeaturedWork, CaseStudyHeader, Experience, Skills, ContactForm
  components/mdx/       blocks usable inside case studies: Glance, Decision, Screens,
                        Figure, Solved, Prototype
  content/work/         one MDX file per case study
  content/about.ts      bio, experience, skills, education
  lib/                  content loader, contact validation, OG renderer, site facts
  types/                shared types (WorkMeta, About, MDX module typing)
  styles/               tokens.css (all raw values) + globals.css (Tailwind mapping)
```

## Contact form

`/api/contact` validates input on the server (shared rules in `src/lib/contact.ts`), rejects cross-site posts, rate-limits per IP, drops honeypot submissions, then sends through [Resend](https://resend.com). Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel (see `.env.example`); without them the route returns 503 and the form shows the email address instead.

## Deploy

Import the repo in Vercel, set the environment variables from `.env.example` (with `NEXT_PUBLIC_SITE_URL` as the production URL), and deploy. No other configuration is needed.

## Design tokens

Every colour, type size, radius and motion value lives in `src/styles/tokens.css`. `globals.css` resets Tailwind's default palette and type scale and maps the tokens to utilities (`bg-bg`, `text-fg-muted`, `text-h2`…), so components can only use tokens. Dark mode switches the token values through `data-theme` on `<html>`, set before first paint. `prefers-reduced-motion` zeroes the motion durations.

## Add a case study

1. Put a 4:3 cover (1600×1200 WebP) in `public/work/<slug>.webp`.
2. Create `src/content/work/<slug>.mdx` with an exported `meta` object (see `src/types/work.ts` for the fields) and the case study body in Markdown.
3. `npm run build` fails with a clear message if a required `meta` field is missing.

Every number in `meta.outcome` must be verifiable: a public store figure, a measured result, or an honest status.

## Fonts and licences

Geist and Geist Mono (SIL Open Font License), loaded through `next/font`. All dependencies are MIT-licensed.
