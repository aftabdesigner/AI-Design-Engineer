import type { Metadata } from 'next';
import Image from 'next/image';
import { getAllWork, loadWork } from '@/lib/work';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllWork()).map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { meta } = await loadWork((await params).slug);
  return { title: meta.title, description: meta.summary };
}

/** Minimal case-study template for Milestone 1; the full template lands in Milestone 2. */
export default async function CaseStudyPage({ params }: Props) {
  const { Content, meta } = await loadWork((await params).slug);
  const facts = [
    { label: 'Role', value: meta.role },
    { label: 'Platform', value: meta.platform },
    { label: 'Year', value: String(meta.year) },
    ...(meta.company ? [{ label: 'Company', value: meta.company }] : []),
  ];

  return (
    <article className="page-x pt-14 sm:pt-20">
      <h1 className="max-w-[22ch] text-h1 font-semibold text-fg">{meta.title}</h1>
      <p className="mt-4 max-w-[58ch] text-body-lg text-fg-muted">{meta.summary}</p>

      <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{f.label}</dt>
            <dd className="mt-1 text-small text-fg">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface-sunk">
        <Image src={meta.cover.src} alt={meta.cover.alt} fill preload sizes="(min-width: 1200px) 1152px, 100vw" className="object-cover" />
      </div>

      <div className="mt-4 max-w-[68ch]">
        <Content />
      </div>
    </article>
  );
}
