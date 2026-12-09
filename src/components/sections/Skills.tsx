import { SectionHeading } from '@/components/ui/SectionHeading';
import type { SkillGroup } from '@/types/about';

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section aria-labelledby="skills-title" className="mt-20">
      <SectionHeading id="skills-title">Skills</SectionHeading>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title}>
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-h3 font-semibold text-fg">{group.title}</h3>
              <span className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{group.level}</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-sm border border-border px-2.5 py-1 text-small text-fg-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
