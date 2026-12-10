import Image from 'next/image';
import Link from 'next/link';
import { CoverFrame } from '@/components/ui/CoverFrame';
import { Icon } from '@/components/ui/Icon';
import { Words } from '@/components/ui/Words';
import type { WorkEntry } from '@/types/work';

/**
 * Selected work as a stack: on tablet and up each project card sticks just below the top
 * and the next one slides over it, so every project gets the whole screen once.
 * Plain CSS sticky, no scroll-jacking; on phones the cards simply follow each other.
 */
export function FeaturedWork({ work }: { work: WorkEntry[] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="page-x scroll-mt-8 pb-8">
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

      <ol className="mt-10 space-y-6 md:space-y-10">
        {work.map((w, i) => (
          <li key={w.slug} className="stack-item" style={{ '--i': i } as React.CSSProperties}>
            <ProjectCard work={w} index={i} />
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

        <span aria-hidden="true" className="mt-6 inline-flex items-center gap-3 self-start text-small font-medium text-fg md:mt-8">
          <span className="grid size-10 place-items-center rounded-full bg-fg text-bg transition-transform transition-base group-hover:translate-x-1">
            <Icon name="arrow-right" />
          </span>
          View case study
        </span>
      </div>

      <CoverFrame slug={work.slug} className="order-1 rounded-[1.25rem] md:order-2">
        <Image
          src={work.cover.src}
          alt={work.cover.alt}
          fill
          sizes="(min-width: 1440px) 620px, (min-width: 768px) 55vw, 100vw"
          className="object-cover transition-transform transition-base group-hover:scale-[1.03]"
        />
      </CoverFrame>
    </article>
  );
}
