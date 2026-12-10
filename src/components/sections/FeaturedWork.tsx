import Image from 'next/image';
import Link from 'next/link';
import { CoverFrame } from '@/components/ui/CoverFrame';
import { Icon } from '@/components/ui/Icon';
import { WorkCover } from '@/components/ui/WorkCover';
import { Words } from '@/components/ui/Words';
import type { WorkEntry } from '@/types/work';

/**
 * Selected work as a stack: on tablet and up each project card sticks just below the top
 * and the next one slides over it, so every project gets the whole screen once.
 * Plain CSS sticky, no scroll-jacking; on phones the cards simply follow each other.
 */
export function FeaturedWork({ work }: { work: WorkEntry[] }) {
  // The lead project opens the section full width; the rest follow as the stack.
  const lead = work[0]?.screens?.length ? work[0] : undefined;
  const rest = lead ? work.slice(1) : work;
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-8 pb-8">
      <div className="page-x">
        <div className="flex items-end justify-between gap-4 border-t border-border pt-6">
          <h2 id="work-title" className="words text-display font-semibold text-fg">
            <Words>Selected work</Words>
          </h2>
          <Link
            href="/work"
            className="group inline-flex h-11 shrink-0 items-center gap-1.5 text-small text-fg-muted transition-colors transition-quick hover:text-fg"
          >
            All work
            <Icon name="arrow-right" className="transition-transform transition-quick group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {lead && <LeadShowcase work={lead} />}

      <ol className="page-x mt-10 space-y-6 md:space-y-10">
        {rest.map((w, i) => (
          <li key={w.slug} className="stack-item" style={{ '--i': i } as React.CSSProperties}>
            <ProjectCard work={w} index={i + (lead ? 1 : 0)} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectCard({ work, index }: { work: WorkEntry; index: number }) {
  const showOutcome = work.outcome && !work.headline?.includes(work.outcome.value);

  return (
    <article className="group relative grid gap-6 rounded-[1.75rem] border border-border bg-surface p-4 shadow-[0_-16px_48px_-32px_rgb(0_0_0/0.35)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent sm:p-6 md:grid-cols-[1fr_1.15fr] md:gap-10 md:p-8 lg:p-10">
      <div className="order-2 flex flex-col px-2 pb-2 md:order-1 md:px-0 md:pb-0">
        <p className="text-small text-fg-muted">
          {String(index + 1).padStart(2, '0')} · {work.role} · {work.year}
        </p>
        <h3 className="mt-3 text-display font-semibold text-fg md:mt-auto">
          <Link
            href={`/work/${work.slug}`}
            transitionTypes={['nav-forward']}
            className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
          >
            {work.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-[36ch] text-body-lg text-fg-muted text-pretty">{work.headline ?? work.summary}</p>

        {showOutcome && work.outcome && (
          <p className="mt-5 flex items-baseline gap-2 text-small text-fg-muted">
            <span className="text-h3 font-semibold text-fg">{work.outcome.value}</span>
            {work.outcome.label}
          </p>
        )}

        <span
          aria-hidden="true"
          className="mt-6 inline-flex items-center gap-3 self-start text-small font-medium text-fg md:mt-8"
        >
          <span className="grid size-10 place-items-center rounded-full bg-fg text-bg transition-transform transition-base group-hover:translate-x-1">
            <Icon name="arrow-right" />
          </span>
          View case study
        </span>
      </div>

      <CoverFrame slug={work.slug} className="order-1 rounded-[1.25rem] md:order-2">
        <WorkCover
          work={work}
          sizes="(min-width: 1440px) 620px, (min-width: 768px) 55vw, 100vw"
          screenSizes="(min-width: 768px) 180px, 28vw"
        />
      </CoverFrame>
    </article>
  );
}

/**
 * The lead project as a wide band of real screens. It starts at page width with rounded
 * corners and opens to the full screen width as it scrolls into view (.lead-band, a CSS
 * scroll-driven clip-path, no JS). Without support, or with reduced motion, it stays at page width.
 */
function LeadShowcase({ work }: { work: WorkEntry }) {
  const screens = work.screens!.slice(0, 3);
  return (
    <article className="group relative mt-10 outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent">
      <div className="lead-band flex items-center justify-center bg-surface-sunk py-14 md:h-[min(88svh,50rem)] md:py-0">
        <div className="lead-phones flex h-full w-full items-center justify-center gap-[3%] md:gap-[2.5%]">
          {screens.map((s, i) => (
            <div
              key={s.src}
              className={`relative aspect-[9/19.5] w-[27%] shrink-0 overflow-hidden rounded-[9%/4.2%] border border-border-strong bg-surface shadow-[0_32px_64px_-32px_rgb(0_0_0/0.5)] md:h-[70%] md:w-auto ${
                i === 1 ? '-translate-y-[4%]' : 'translate-y-[4%]'
              }`}
            >
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 300px, 28vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </div>

      <div className="page-x mt-6 grid gap-4 md:mt-8 md:grid-cols-[1fr_1fr] md:items-end md:gap-10">
        <div>
          <p className="text-small text-fg-muted">
            01 · {work.role} · {work.year}
          </p>
          <h3 className="mt-3 text-display font-semibold text-fg">
            <Link
              href={`/work/${work.slug}`}
              transitionTypes={['nav-forward']}
              className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
            >
              {work.title}
            </Link>
          </h3>
        </div>
        <div className="flex flex-col gap-5 md:items-start">
          <p className="max-w-[40ch] text-body-lg text-fg-muted text-pretty">{work.headline ?? work.summary}</p>
          <span aria-hidden="true" className="inline-flex items-center gap-3 text-small font-medium text-fg">
            <span className="grid size-10 place-items-center rounded-full bg-fg text-bg transition-transform transition-base group-hover:translate-x-1">
              <Icon name="arrow-right" />
            </span>
            View case study
          </span>
        </div>
      </div>
    </article>
  );
}
