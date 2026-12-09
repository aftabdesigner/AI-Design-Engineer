'use client';

import { useEffect, useRef, useState } from 'react';

const rows = [
  { label: 'Junk files', size: '1.2 GB' },
  { label: 'Large videos', size: '3.8 GB' },
  { label: 'Duplicates', size: '640 MB' },
];

/**
 * Phone Cleaner's home screen rebuilt in code, drawn at phone scale (hence its own small type sizes). Every colour, radius and gap reads
 * from --pg-* variables set by the playground, so the controls restyle it live.
 * "Clean Now" really runs: the ring animates down and the button reports the result.
 */
export function PreviewScreen() {
  const [cleaned, setCleaned] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function clean() {
    setCleaned(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCleaned(false), 2600);
  }

  return (
    <div
      className="flex h-full flex-col bg-[var(--pg-bg)] text-[var(--pg-fg)] transition-colors"
      style={{ padding: 'var(--pg-space)', gap: 'var(--pg-space)', transitionDuration: 'var(--dur-base)' }}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold">
        <span>9:41</span>
        <span className="text-[var(--pg-muted)]">5G ▮▮▮</span>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold">Phone Cleaner</p>
        <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-[var(--pg-on-accent)]" style={{ background: 'var(--pg-accent)' }}>
          PRO
        </span>
      </div>

      <div
        className="grid place-items-center border border-[var(--pg-border)] bg-[var(--pg-surface)] transition-[border-radius]"
        style={{ borderRadius: 'var(--pg-radius)', padding: 'var(--pg-space)', transitionDuration: 'var(--dur-base)' }}
      >
        <div
          className="grid size-28 place-items-center rounded-full"
          style={{
            ['--pg-used' as string]: cleaned ? '48%' : '52%',
            background: 'conic-gradient(var(--pg-accent) var(--pg-used), var(--pg-border) 0)',
            transition: '--pg-used var(--dur-slow) var(--motion-ease)',
          }}
        >
          <div className="grid size-[5.75rem] place-items-center rounded-full bg-[var(--pg-surface)] text-center">
            <span>
              <span className="block text-[22px] font-semibold leading-none">{cleaned ? '48%' : '52%'}</span>
              <span className="mt-1 block text-[10px] text-[var(--pg-muted)]">storage used</span>
            </span>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-[var(--pg-muted)]">{cleaned ? '61.0' : '66.6'} of 128 GB</p>
        <button
          type="button"
          onClick={clean}
          className="mt-3 w-full py-2.5 text-[13px] font-semibold text-[var(--pg-on-accent)] transition-[border-radius,transform] active:scale-[0.98]"
          style={{ background: 'var(--pg-accent)', borderRadius: 'calc(var(--pg-radius) * 0.75)', transitionDuration: 'var(--dur-fast)' }}
        >
          {cleaned ? '✓ Cleaned 5.6 GB' : 'Clean Now'}
        </button>
      </div>

      <ul
        className="grid border border-[var(--pg-border)] bg-[var(--pg-surface)] transition-[border-radius]"
        style={{ borderRadius: 'var(--pg-radius)', transitionDuration: 'var(--dur-base)' }}
      >
        {rows.map((row, i) => (
          <li
            key={row.label}
            className={`flex items-center gap-3 text-[12px] ${i ? 'border-t border-[var(--pg-border)]' : ''}`}
            style={{ padding: 'calc(var(--pg-space) * 0.75) var(--pg-space)' }}
          >
            <span
              className="size-6 shrink-0"
              style={{ background: 'color-mix(in srgb, var(--pg-accent) 16%, transparent)', borderRadius: 'calc(var(--pg-radius) * 0.45)' }}
            />
            <span className="flex-1 font-medium">{row.label}</span>
            <span className={cleaned ? 'text-[var(--pg-muted)] line-through' : 'text-[var(--pg-muted)]'}>{row.size}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
