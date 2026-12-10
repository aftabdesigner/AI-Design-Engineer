import { Playground } from '@/components/playground/Playground';
import { Availability } from '@/components/ui/Availability';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { CountUp } from '@/components/ui/CountUp';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-scene page-x grid gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16"
    >
      <div className="hero-copy">
        <Availability className="mb-6" />
        {/* Each line rises out of its own mask once on load (≈0.5s, zero with reduced motion). */}
        <h1 id="hero-title" className="text-hero font-semibold text-fg">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="rise">{site.firstName}</span>
          </span>{' '}
          <span className="flex items-baseline">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="rise [animation-delay:70ms]">{site.lastName}</span>
            </span>
            {/* The full stop is the signature: outside the mask so it can grow past the line on scroll. */}
            <span className="dot-pop relative text-transparent">
              .
              <span aria-hidden="true" className="dot-fill absolute bottom-[0.12em] left-[0.04em] size-[0.15em] rounded-full bg-accent" />
            </span>
          </span>
        </h1>
        <p className="mt-6 overflow-hidden text-h2 font-medium text-fg">
          <span className="rise [animation-delay:140ms]">{site.title}.</span>
        </p>
        <p className="mt-1 overflow-hidden text-h2 text-fg-muted">
          <span className="rise [animation-delay:190ms]">I design it. I build it.</span>
        </p>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1 font-mono text-small text-fg-muted">
          {site.proof.map((p) => (
            <li key={p.label}>
              <CountUp value={p.value} className="text-fg" /> {p.label}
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
