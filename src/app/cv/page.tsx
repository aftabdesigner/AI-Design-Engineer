import type { Metadata } from 'next';
import { PageTransition } from '@/components/layout/PageTransition';
import { Availability } from '@/components/ui/Availability';
import { PrintButton } from '@/components/ui/PrintButton';
import { education, experience, intro, languages, skills } from '@/content/about';
import { site } from '@/lib/site';
import { getAllWork } from '@/lib/work';

export const metadata: Metadata = {
  title: 'CV',
  description: `CV of ${site.name}, ${site.title}: experience, selected work, skills and education.`,
  alternates: { canonical: '/cv' },
};

/**
 * The CV, built from the same content as the rest of the site so the two never disagree.
 * Reads on screen; prints to a clean light A4 page (header, footer and buttons hidden).
 */
export default async function CvPage() {
  const work = await getAllWork();
  const host = site.url.replace(/^https?:\/\//, '');
  const contacts = [
    { label: site.email, href: `mailto:${site.email}` },
    { label: host, href: site.url },
    ...site.socials,
  ];

  return (
    <PageTransition>
      <article className="page-x max-w-[52rem] pt-12 sm:pt-16 print:max-w-none print:p-0">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8 print:pb-5">
          <div>
            <h1 className="text-h1 font-semibold text-fg">{site.name}</h1>
            <p className="mt-1 text-h3 text-fg-muted">{site.title}</p>
            <Availability className="mt-4" />
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-small text-fg-muted">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="underline decoration-border-strong underline-offset-4 hover:text-fg">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <PrintButton />
        </header>

        <Block title="Summary">
          <p className="text-body text-fg">{intro.join(' ')}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-small text-fg-muted">
            {site.proof.map((p) => (
              <li key={p.label}>
                <span className="text-fg">{p.value}</span> {p.label}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Experience">
          <ol className="space-y-6">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="break-inside-avoid">
                <Row left={job.role} right={job.period} />
                <p className="text-small text-fg-muted">
                  {job.company} · {job.location}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-small text-fg-muted marker:text-fg-subtle">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Selected work">
          <ul className="space-y-4">
            {work.map((w) => (
              <li key={w.slug} className="break-inside-avoid">
                <Row left={w.title} right={[w.year, w.platform].join(' · ')} />
                <p className="text-small text-fg-muted">
                  {w.summary}
                  {w.outcome && ` ${w.outcome.value} ${w.outcome.label}.`}{' '}
                  <a href={`${site.url}/work/${w.slug}`} className="underline decoration-border-strong underline-offset-4 hover:text-fg">
                    Case study
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Skills">
          <dl className="space-y-2 text-small">
            {skills.map((g) => (
              <div key={g.title} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-medium text-fg">
                  {g.title} <span className="font-normal text-fg-subtle">· {g.level}</span>
                </dt>
                <dd className="text-fg-muted">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <div className="grid gap-x-10 sm:grid-cols-2">
          <Block title="Education">
            <ul className="space-y-3 text-small">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-medium text-fg">{e.title}</p>
                  <p className="text-fg-muted">
                    {e.place} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Languages">
            <p className="text-small text-fg-muted">{languages.join(', ')}</p>
          </Block>
        </div>
      </article>
    </PageTransition>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 print:mt-6">
      <h2 className="mb-4 font-mono text-micro uppercase tracking-wide text-fg-subtle print:mb-2">{title}</h2>
      {children}
    </section>
  );
}

function Row({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="text-body font-semibold text-fg">{left}</h3>
      <p className="font-mono text-micro text-fg-subtle">{right}</p>
    </div>
  );
}
