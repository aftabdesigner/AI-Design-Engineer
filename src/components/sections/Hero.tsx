import { Availability } from '@/components/ui/Availability';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';

/** One idea per screen: the name, set as large as the page allows, and one line on what I do. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-scene page-x pt-12 pb-16 sm:pt-20 lg:pt-24 lg:pb-24">
      <Availability />

      {/* Each line rises out of its own mask once on load (≈0.5s, zero with reduced motion). */}
      <h1 id="hero-title" className="mt-8 text-hero font-semibold text-fg lg:mt-12 lg:flex lg:items-baseline lg:gap-[0.24em]">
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

      <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:mt-14 lg:grid-cols-[1fr_auto] lg:items-end">
        <p className="max-w-[24ch] overflow-hidden text-h1 font-medium text-balance">
          <span className="rise block [animation-delay:140ms]">
            <span className="text-fg">{site.title}.</span>{' '}
            <span className="text-fg-muted">I design mobile apps people use, and build them.</span>
          </span>
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#work">
            See work <Icon name="arrow-right" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
