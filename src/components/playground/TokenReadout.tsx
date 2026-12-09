'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { tokens: { name: string; value: string }[] };

/** The live CSS the controls produce, with a one-tap copy. */
export function TokenReadout({ tokens }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const css = `.screen {\n${tokens.map((t) => `  ${t.name}: ${t.value};`).join('\n')}\n}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked (insecure context or permission): the code stays selectable.
    }
  }

  return (
    <div className="rounded-md border border-border bg-surface-sunk">
      <div className="flex items-center justify-between border-b border-border px-3">
        <span className="font-mono text-micro text-fg-subtle">tokens.css</span>
        <button
          type="button"
          onClick={copy}
          className="h-9 font-mono text-micro text-fg-muted transition-colors transition-quick hover:text-fg"
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-micro text-fg-muted select-all">
        {tokens.map((t) => (
          <span key={t.name} className="block">
            <span className="text-fg-subtle">{t.name}:</span> <span className="text-fg">{t.value}</span>;
          </span>
        ))}
      </pre>
      <span role="status" className="sr-only">
        {copied ? 'CSS copied to clipboard' : ''}
      </span>
    </div>
  );
}
