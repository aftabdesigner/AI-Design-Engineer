type Props = { problem: string; did: string; outcome: string };

/** The whole story in three lines, for people who skim. */
export function Glance({ problem, did, outcome }: Props) {
  const rows = [
    { label: 'Problem', text: problem },
    { label: 'What I did', text: did },
    { label: 'Outcome', text: outcome },
  ];

  return (
    <dl className="my-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
      {rows.map((row) => (
        <div key={row.label} className="bg-surface p-5">
          <dt className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{row.label}</dt>
          <dd className="mt-2 text-body text-fg">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}
