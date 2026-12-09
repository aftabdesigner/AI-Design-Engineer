import Image from 'next/image';
import Link from 'next/link';
import type { WorkEntry } from '@/types/work';
import { CoverFrame } from './CoverFrame';
import { Icon } from './Icon';

type Props = {
  work: WorkEntry;
  /** Preload the cover — set only for the card that is the page's largest above-the-fold image. */
  preload?: boolean;
  headingLevel?: 'h2' | 'h3';
  /** Off on the homepage, where the card is title + proof only. */
  showSummary?: boolean;
};

/**
 * Whole-card link without nesting interactive elements: the title link's ::after
 * stretches over the card, and the card draws the focus ring via :has().
 */
export function CaseStudyCard({ work, preload = false, headingLevel: Heading = 'h3', showSummary = true }: Props) {
  const meta = [work.year, work.platform, work.company].filter(Boolean).join(' · ');

  return (
    <article className="group relative flex flex-col rounded-lg outline-offset-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent">
      <CoverFrame slug={work.slug}>
        <Image
          src={work.cover.src}
          alt={work.cover.alt}
          fill
          sizes="(min-width: 1440px) 560px, (min-width: 768px) 50vw, 100vw"
          preload={preload}
          className="object-cover transition-transform transition-base group-hover:scale-[1.015]"
        />
      </CoverFrame>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{meta}</p>
          <Heading className="mt-1.5 text-h3 font-semibold text-fg">
            <Link
              href={`/work/${work.slug}`}
              transitionTypes={['nav-forward']}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {work.title}
            </Link>
          </Heading>
          {showSummary && <p className="mt-1.5 text-body text-fg-muted">{work.summary}</p>}
        </div>
        <Icon
          name="arrow-right"
          className="mt-6 shrink-0 text-fg-subtle transition-[transform,color] transition-quick group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>

      {work.outcome && (
        <p className="mt-4 flex items-baseline gap-2 border-t border-border pt-3 text-small text-fg-muted">
          <span className="font-mono font-medium text-fg">{work.outcome.value}</span>
          {work.outcome.label}
        </p>
      )}
    </article>
  );
}
