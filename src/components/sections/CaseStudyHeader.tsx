import { CoverFrame } from '@/components/ui/CoverFrame';
import { Icon } from '@/components/ui/Icon';
import { WorkCover } from '@/components/ui/WorkCover';
import type { WorkEntry } from '@/types/work';

/** Title, facts, proof numbers and cover at the top of a case study. */
export function CaseStudyHeader({ work }: { work: WorkEntry }) {
  const facts = [
    { label: 'Role', value: work.role },
    { label: work.company ? 'Company' : 'Platform', value: work.company ?? work.platform },
    { label: 'Year', value: String(work.year) },
    { label: 'Tools', value: work.tools.join(', ') },
  ];

  return (
    <header>
      <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Case study · {work.platform}</p>
      <h1 className="mt-3 max-w-[22ch] text-h1 font-semibold text-fg">{work.title}</h1>
      <p className="mt-4 max-w-[58ch] text-body-lg text-fg-muted">{work.summary}</p>

      <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{f.label}</dt>
            <dd className="mt-1 text-small text-fg">{f.value}</dd>
          </div>
        ))}
      </dl>

      {(work.stats?.length || work.status) && (
        <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-4 rounded-lg bg-surface-sunk p-5">
          {work.stats?.map((s) => (
            <div key={s.label}>
              <p className="font-mono text-h2 font-medium tracking-tight text-fg">{s.value}</p>
              <p className="text-small text-fg-muted">
                {s.label} <span className="text-fg-subtle">· {s.source}</span>
              </p>
            </div>
          ))}
          {!work.stats?.length && work.status && (
            <p className="text-small text-fg">
              <span className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Status · </span>
              {work.status}
            </p>
          )}
          {work.store && (
            <a
              href={work.store}
              target="_blank"
              rel="noopener"
              className="ml-auto inline-flex h-11 items-center gap-1.5 text-small text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent"
            >
              View on Google Play <Icon name="arrow-up-right" />
            </a>
          )}
        </div>
      )}

      <CoverFrame slug={work.slug} className="mt-10" interactive={false}>
        <WorkCover work={work} preload sizes="(min-width: 1200px) 1152px, 100vw" screenSizes="(min-width: 1200px) 320px, 28vw" />
      </CoverFrame>
    </header>
  );
}
