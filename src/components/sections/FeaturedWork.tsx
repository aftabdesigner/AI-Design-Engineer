import Link from 'next/link';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { Icon } from '@/components/ui/Icon';
import { Words } from '@/components/ui/Words';
import type { WorkEntry } from '@/types/work';

export function FeaturedWork({ work }: { work: WorkEntry[] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="page-x scroll-mt-8">
      <div className="flex items-baseline justify-between gap-4 border-t border-border pt-6">
        <h2 id="work-title" className="words text-h2 font-semibold text-fg">
          <Words>Selected work</Words>
        </h2>
        <Link
          href="/work"
          className="group inline-flex h-11 items-center gap-1.5 text-small text-fg-muted transition-colors transition-quick hover:text-fg"
        >
          All work
          <Icon name="arrow-right" className="transition-transform transition-quick group-hover:translate-x-0.5" />
        </Link>
      </div>

      <ul className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {work.map((w) => (
          <li key={w.slug} className="reveal">
            <CaseStudyCard work={w} showSummary={false} />
          </li>
        ))}
      </ul>
    </section>
  );
}
