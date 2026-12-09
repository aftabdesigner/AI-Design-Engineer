import { Playground } from '@/components/playground/Playground';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="page-x grid gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16"
    >
      <div>
        <h1 id="hero-title" className="text-hero font-semibold text-fg">
          {site.firstName}
          <br />
          {site.lastName}
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-h2 font-medium text-fg">{site.title}.</p>
        <p className="mt-1 text-h2 text-fg-muted">I design it. I build it.</p>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1 font-mono text-small text-fg-muted">
          {site.proof.map((p) => (
            <li key={p.label}>
              <span className="text-fg">{p.value}</span> {p.label}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#work">
            See work <Icon name="arrow-right" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </div>

      <Playground />
    </section>
  );
}
