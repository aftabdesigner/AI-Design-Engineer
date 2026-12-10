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

          {/* Bento: the downloads figure leads, the other two stack beside it. */}
          <dl className="mt-14 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-3 lg:grid-rows-2">
            {site.proof.map((p, i) => (
              <div
                key={p.label}
                className={`flex flex-col justify-between gap-6 rounded-[1.25rem] border border-border bg-surface p-5 lg:p-7 ${
                  i === 0 ? 'col-span-2 lg:row-span-2' : ''
                }`}
              >
                <dt className="sr-only">{p.label}</dt>
                <dd className={`font-semibold text-fg ${i === 0 ? 'text-hero leading-none' : 'text-display'}`}>
                  <CountUp value={p.value} />
                </dd>
                <dd aria-hidden="true" className="text-small text-fg-muted">
                  {p.label}
                  {i === 0 && <span className="block text-fg-subtle">Public Google Play listings of apps I designed, Nov 2026</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
