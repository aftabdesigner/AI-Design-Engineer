import { Words } from '@/components/ui/Words';
import { testimonials, workedWith, type Testimonial } from '@/content/testimonials';

const initials = (name: string) =>
  name
    .replace(/\./g, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

function Person({ t, large = false }: { t: Testimonial; large?: boolean }) {
  return (
    <figcaption className={`flex items-center gap-3 ${large ? 'mt-10' : 'mt-6'}`}>
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-fg text-small font-semibold text-bg">
        {initials(t.name)}
      </span>
      <span className="text-small">
        <span className="block font-semibold text-fg">{t.name}</span>
        <span className="block text-fg-muted">
          {t.role}
          {t.company ? `, ${t.company}` : ''}
        </span>
      </span>
    </figcaption>
  );
}

/** Kind words: the manager quote leads, two shorter ones follow. Then the people and companies I've worked with. */
export function Testimonials() {
  const [lead, ...rest] = testimonials;
  if (!lead) return null;

  return (
    <section aria-labelledby="words-title" className="page-x py-20 lg:py-32">
      <h2 id="words-title" className="words border-t border-border pt-6 text-display font-semibold text-fg">
        <Words>What people say</Words>
      </h2>

      <figure className="reveal mt-12 lg:mt-16">
        <blockquote className="max-w-[34ch] text-h1 font-medium text-fg text-pretty">“{lead.quote}”</blockquote>
        <Person t={lead} large />
      </figure>

      <div className="mt-16 grid gap-12 border-t border-border pt-10 md:grid-cols-2 md:gap-16">
        {rest.map((t) => (
          <figure key={t.name} className="reveal">
            <blockquote className="text-body-lg text-fg text-pretty">“{t.quote}”</blockquote>
            <Person t={t} />
          </figure>
        ))}
      </div>

      <div className="mt-20 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-baseline md:gap-12">
        <h3 className="shrink-0 text-small text-fg-muted">Worked with</h3>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-h2 font-semibold text-fg-muted">
          {workedWith.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
