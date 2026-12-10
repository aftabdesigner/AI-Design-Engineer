import { Words } from './Words';

type Props = { id: string; children: React.ReactNode };

/** The ruled h2 used to open every page section. Words rise in as it scrolls into view. */
export function SectionHeading({ id, children }: Props) {
  return (
    <h2 id={id} className="words border-t border-border pt-6 text-h2 font-semibold text-fg">
      <Words>{children}</Words>
    </h2>
  );
}
