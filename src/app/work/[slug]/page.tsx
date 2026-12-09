import type { Metadata } from 'next';
import Link from 'next/link';
import { PageTransition } from '@/components/layout/PageTransition';
import { CaseStudyHeader } from '@/components/sections/CaseStudyHeader';
import { Icon } from '@/components/ui/Icon';
import { getAllWork, loadWork } from '@/lib/work';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllWork()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = await loadWork(slug);
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: 'article', title: meta.title, description: meta.summary },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const [{ Content, meta }, all] = await Promise.all([loadWork(slug), getAllWork()]);
  const index = all.findIndex((w) => w.slug === slug);
  const next = all[(index + 1) % all.length];

  return (
    <PageTransition>
    <article className="page-x pt-12 sm:pt-16">
      <CaseStudyHeader work={meta} />

      <div className="mt-6 max-w-[68ch]">
        <Content />
      </div>

      {next && next.slug !== slug && (
        <nav aria-label="Next case study" className="mt-20 border-t border-border pt-6">
          <Link href={`/work/${next.slug}`} transitionTypes={['nav-forward']} className="group flex items-center justify-between gap-4">
            <span>
              <span className="block font-mono text-micro uppercase tracking-wide text-fg-subtle">Next case study</span>
              <span className="mt-1 block text-h2 font-semibold text-fg group-hover:text-accent">{next.title}</span>
            </span>
            <Icon name="arrow-right" className="shrink-0 text-fg-subtle transition-transform transition-quick group-hover:translate-x-1" />
          </Link>
        </nav>
      )}
    </article>
    </PageTransition>
  );
}
