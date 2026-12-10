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
  // With an outcome headline as the title, the app name moves into the meta line.
  const meta = [work.headline ? work.title : null, work.year, work.platform].filter(Boolean).join(' · ');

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
      {/* Decorative: the title link is the real link. The arrow opens into a label on hover/focus.
          Outside the cover frame so it stays put while the image drifts (parallax). */}
      <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-10 flex h-10 items-center rounded-full bg-fg pr-3 pl-3 text-small font-medium text-bg shadow-sm transition-[padding] transition-base group-hover:pl-4 group-has-[a:focus-visible]:pl-4"
        >
          <span className="grid grid-cols-[0fr] transition-[grid-template-columns] transition-base group-hover:grid-cols-[1fr] group-has-[a:focus-visible]:grid-cols-[1fr]">
            <span className="overflow-hidden whitespace-nowrap">View case study&nbsp;</span>
          </span>
          <Icon name="arrow-up-right" />
        </span>

      <div className="mt-4 min-w-0">
        <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{meta}</p>
        <Heading className="mt-1.5 text-h3 font-semibold text-balance text-fg">
          <Link
            href={`/work/${work.slug}`}
            transitionTypes={['nav-forward']}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {work.headline ?? work.title}
          </Link>
        </Heading>
        {showSummary && <p className="mt-1.5 text-body text-fg-muted">{work.summary}</p>}
      </div>

      {work.outcome && !work.headline?.includes(work.outcome.value) && (
        <p className="mt-4 flex items-baseline gap-2 border-t border-border pt-3 text-small text-fg-muted">
          <span className="font-mono font-medium text-fg">{work.outcome.value}</span>
          {work.outcome.label}
        </p>
      )}
    </article>
  );
}
