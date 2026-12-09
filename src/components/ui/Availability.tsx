import { site } from '@/lib/site';

/** Where I am and how I work, for recruiters hiring across time zones. */
export function Availability({ className = '' }: { className?: string }) {
  const city = site.location.split(',')[0];
  return (
    <p className={`flex items-center gap-2 font-mono text-micro uppercase tracking-wide text-fg-muted ${className}`}>
      <span className="size-2 shrink-0 rounded-full bg-positive" aria-hidden="true" />
      <span>
        {site.availability} · {city}, {site.timezone}
      </span>
    </p>
  );
}
