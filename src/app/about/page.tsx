import type { Metadata } from 'next';
import { PageTransition } from '@/components/layout/PageTransition';
import Image from 'next/image';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';
import { Availability } from '@/components/ui/Availability';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { education, experience, intro, languages, skills } from '@/content/about';

export const metadata: Metadata = {
  title: 'About',
  description: 'Lead Designer at Terafort moving into design engineering: experience, skills and education.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <PageTransition>
    <div className="page-x pt-12 sm:pt-16">
      <div className="grid gap-10 md:grid-cols-[1fr_18rem] md:items-start">
        <div>
          <h1 className="text-h1 font-semibold text-fg">About</h1>
          <Availability className="mt-4" />
          {intro.map((p) => (
            <p key={p} className="mt-5 max-w-[60ch] text-body-lg text-fg-muted">
              {p}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/cv" variant="secondary">
              View CV
            </ButtonLink>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-72 overflow-hidden rounded-lg border border-border bg-surface-sunk">
          <Image src="/portrait-about.webp" alt="Portrait of Aftab Ahmad" fill preload sizes="288px" className="object-cover" />
        </div>
      </div>

      <Experience items={experience} />
      <Skills groups={skills} />

      <section aria-labelledby="education-title" className="mt-20 grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeading id="education-title">Education</SectionHeading>
          <ul className="mt-6 space-y-5">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{e.period}</p>
                <p className="mt-1 text-body font-medium text-fg">{e.title}</p>
                <p className="text-small text-fg-muted">{e.place}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading id="languages-title">Languages</SectionHeading>
          <ul className="mt-6 space-y-2 text-body text-fg-muted">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
    </PageTransition>
  );
}
