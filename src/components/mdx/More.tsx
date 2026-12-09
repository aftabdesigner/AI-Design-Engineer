import { Icon } from '@/components/ui/Icon';

type Props = { label: string; children: React.ReactNode };

/**
 * Collapsible section for long reading (e.g. the full process), so a case study
 * stays skimmable. Native <details>: keyboard and screen-reader support, no JS.
 */
export function More({ label, children }: Props) {
  return (
    <details className="group my-8 rounded-lg border border-border">
      <summary className="flex h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 text-body font-medium text-fg [&::-webkit-details-marker]:hidden">
        {label}
        <Icon name="arrow-right" className="rotate-90 text-fg-subtle transition-transform transition-quick group-open:-rotate-90" />
      </summary>
      <div className="border-t border-border px-5 pt-5">{children}</div>
    </details>
  );
}
