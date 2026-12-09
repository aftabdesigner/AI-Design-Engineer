import { SectionHeading } from '@/components/ui/SectionHeading';
import type { Experience as ExperienceItem } from '@/types/about';

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section aria-labelledby="experience-title" className="mt-20">
      <SectionHeading id="experience-title">Experience</SectionHeading>
      <ol className="mt-8 space-y-10">
        {items.map((job) => (
          <li key={`${job.company}-${job.period}`} className="reveal grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
            <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle md:pt-1.5">{job.period}</p>
            <div>
              <h3 className="text-h3 font-semibold text-fg">{job.role}</h3>
              <p className="text-small text-fg-muted">
                {job.company} · {job.location}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body text-fg-muted marker:text-fg-subtle">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
