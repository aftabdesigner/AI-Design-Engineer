type Props = { items: { problem: string; solution: string }[] };

/** Each part of the problem next to how the design answers it. */
export function Solved({ items }: Props) {
  return (
    <div className="reveal my-10 overflow-hidden rounded-lg border border-border">
      <table className="w-full border-collapse text-left text-body">
        <thead className="bg-surface-sunk">
          <tr>
            <th scope="col" className="w-1/2 px-4 py-3 font-mono text-micro font-normal uppercase tracking-wide text-fg-subtle">
              Problem
            </th>
            <th scope="col" className="px-4 py-3 font-mono text-micro font-normal uppercase tracking-wide text-fg-subtle">
              How the design solves it
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.problem} className="border-t border-border align-top">
              <td className="px-4 py-3 text-fg-muted">{item.problem}</td>
              <td className="px-4 py-3 text-fg">{item.solution}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
