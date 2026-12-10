import { CountUp } from '@/components/ui/CountUp';
import { LitText } from '@/components/ui/LitText';
import { site } from '@/lib/site';

// Every claim here is backed by site.proof or the About page. No unsourced numbers.
const STATEMENT =
  'Most of my projects start with a messy problem and end with an app that just works. For six years I have designed mobile apps at Terafort and for clients, from the first research call to the final screen. Now I take the design past the handoff and into code. This site is one of them.';

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="page-x py-20 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
        <h2 id="intro-title" className="text-small text-fg-muted">
          Hello
        </h2>
        <div>
          <p className="lit text-h1 font-medium text-fg text-pretty">
            <LitText text={STATEMENT} />
          </p>

          <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-border pt-6 lg:mt-20">
            {site.proof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="text-display font-semibold text-fg">
                  <CountUp value={p.value} />
                </dd>
                <dd aria-hidden="true" className="mt-1 text-small text-fg-muted">
                  {p.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
