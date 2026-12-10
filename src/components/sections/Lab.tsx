import { Playground } from '@/components/playground/Playground';
import { Words } from '@/components/ui/Words';

/** The live playground, in its own section: proof that the designs are built, not just drawn. */
export function Lab() {
  return (
    <section aria-labelledby="lab-title" className="page-x pt-4 pb-20 lg:pb-28">
      <div className="grid gap-12 rounded-[1.75rem] border border-border bg-surface-sunk p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:p-14">
        <div className="max-w-[30rem]">
          <h2 id="lab-title" className="words text-display font-semibold text-fg">
            <span className="block">
              <Words>I design it.</Words>
            </span>
            <span className="block">
              <Words>I build it.</Words>
            </span>
          </h2>
          <p className="mt-5 text-body-lg text-fg-muted text-pretty">
            A real Phone Cleaner screen, rebuilt in code with design tokens. Change the theme, accent, radius and density and it updates live, the same way a design system does in a shipped app.
          </p>
        </div>
        <Playground />
      </div>
    </section>
  );
}
