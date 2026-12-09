import { ButtonLink } from '@/components/ui/ButtonLink';
import { Icon } from '@/components/ui/Icon';
import { site } from '@/lib/site';

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="page-x pt-12 pb-10 sm:pt-16 sm:pb-12">
      <p className="font-mono text-micro uppercase tracking-wide text-fg-subtle">
        {site.title} · {site.location} · {site.timezone}
      </p>

      <h1 id="hero-title" className="mt-5 max-w-[24ch] text-display font-semibold text-fg">
        I design mobile and AI products, then build them in code.
      </h1>

      <p className="mt-6 max-w-[58ch] text-body-lg text-fg-muted">
        Lead Designer at Terafort, where the apps I designed have passed 11 million downloads on Google Play. I now take
        my work past the Figma handoff: this site is designed and coded by me in Next.js and TypeScript, with AI coding
        tools I direct and review.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="#work">
          See selected work <Icon name="arrow-right" />
        </ButtonLink>
        {site.sourceRepo ? (
          <ButtonLink href={site.sourceRepo} variant="secondary" target="_blank" rel="noopener">
            Read the source <Icon name="arrow-up-right" />
          </ButtonLink>
        ) : (
          <ButtonLink href={`mailto:${site.email}`} variant="secondary">
            Email me
          </ButtonLink>
        )}
      </div>

      <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6">
        {site.proof.map((item) => (
          // Label first in the DOM for screen readers, value shown first visually.
          <div key={item.label} className="flex flex-col-reverse gap-1">
            <dt className="text-micro text-fg-muted sm:text-small">{item.label}</dt>
            <dd className="font-mono text-h2 font-medium tracking-tight text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
