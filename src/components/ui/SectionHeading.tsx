type Props = { id: string; children: React.ReactNode };

/** The ruled h2 used to open every page section. */
export function SectionHeading({ id, children }: Props) {
  return (
    <h2 id={id} className="border-t border-border pt-6 text-h2 font-semibold text-fg">
      {children}
    </h2>
  );
}
