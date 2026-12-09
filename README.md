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
  app/                  routes (home, /work, /work/[slug])
  components/ui/        primitives: ButtonLink, CaseStudyCard, Icon
  components/layout/    Header, Footer, theme script + toggle
  components/sections/  Hero, FeaturedWork
  content/work/         one MDX file per case study
  lib/                  content loader, site facts
  types/                shared types (WorkMeta, MDX module typing)
  styles/               tokens.css (all raw values) + globals.css (Tailwind mapping)
```

## Design tokens

Every colour, type size, radius and motion value lives in `src/styles/tokens.css`. `globals.css` resets Tailwind's default palette and type scale and maps the tokens to utilities (`bg-bg`, `text-fg-muted`, `text-h2`…), so components can only use tokens. Dark mode switches the token values through `data-theme` on `<html>`, set before first paint. `prefers-reduced-motion` zeroes the motion durations.

## Add a case study

1. Put a 4:3 cover (1600×1200 WebP) in `public/work/<slug>.webp`.
2. Create `src/content/work/<slug>.mdx` with an exported `meta` object (see `src/types/work.ts` for the fields) and the case study body in Markdown.
3. `npm run build` fails with a clear message if a required `meta` field is missing.

Every number in `meta.outcome` must be verifiable: a public store figure, a measured result, or an honest status.

## Fonts and licences

Geist and Geist Mono (SIL Open Font License), loaded through `next/font`. All dependencies are MIT-licensed.
