import type { Metadata } from 'next';
import { PageTransition } from '@/components/layout/PageTransition';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { getAllWork } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies of mobile and AI products I designed, with real outcomes.',
};

export default async function WorkPage() {
  const work = await getAllWork();

  return (
    <PageTransition>
    <div className="page-x pt-14 sm:pt-20">
      <h1 className="text-h1 font-semibold text-fg">Work</h1>
      <p className="mt-4 max-w-[58ch] text-body-lg text-fg-muted">
        Products I designed end to end, from research to the shipped app. Numbers are public store figures or results I
        can show.
      </p>
      <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {work.map((w, i) => (
          <li key={w.slug}>
            <CaseStudyCard work={w} headingLevel="h2" preload={i === 0} />
          </li>
        ))}
      </ul>
    </div>
    </PageTransition>
  );
}
