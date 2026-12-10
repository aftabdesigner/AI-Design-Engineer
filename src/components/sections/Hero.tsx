import { Availability } from '@/components/ui/Availability';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';
import { DotField } from './DotField';
import { LivingName } from './LivingName';
import { ScreenOrbit } from './ScreenOrbit';

/** One idea per screen: the name, set as large as the page allows, and one line on what I do. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-scene relative overflow-clip">
      {/* A design-canvas dot grid that answers the cursor and taps (DotField). */}
      <DotField />
      {/* My app screens turning on a 3D ring: under the content on phones, to the right on desktop. */}
      <ScreenOrbit className="pointer-events-none absolute inset-x-0 bottom-2 h-[21rem] w-full lg:inset-x-auto lg:right-0 lg:bottom-0 lg:h-[68%] lg:w-[62%]" />
      <div className="page-x relative pt-12 pb-[22rem] sm:pt-20 lg:flex lg:min-h-[min(calc(100svh-4rem),60rem)] lg:flex-col lg:pt-24 lg:pb-20">
        <Availability />

        {/* Each line rises out of its own mask once on load (≈0.5s, zero with reduced motion). */}
        {/* Letters swell under the cursor or finger (LivingName); the label keeps it one clean heading for screen readers. */}
        <h1
          id="hero-title"
          aria-label={`${site.firstName} ${site.lastName}.`}
          className="mt-8 text-hero font-semibold text-fg lg:mt-12 lg:flex lg:items-baseline lg:gap-[0.24em]"
        >
          <LivingName first={site.firstName} last={site.lastName} />
        </h1>

        <div className="frame-ticks mt-10 grid gap-8 border-t border-border pt-8 lg:mt-14 lg:max-w-[44%]">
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
      </div>
    </section>
  );
}
