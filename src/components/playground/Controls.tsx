'use client';

/**
 * Native radio groups and a range input, styled. Native inputs give keyboard
 * support (arrow keys, Tab) and screen-reader semantics for free.
 */

type Option<T extends string> = { id: T; label: string };

type SegmentedProps<T extends string> = {
  legend: string;
  name: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

export function Segmented<T extends string>({ legend, name, options, value, onChange }: SegmentedProps<T>) {
  return (
    <fieldset>
      <legend className="font-mono text-micro uppercase tracking-wide text-fg-subtle">{legend}</legend>
      <div className="mt-2 inline-flex rounded-md border border-border bg-surface-sunk p-0.5">
        {options.map((o) => (
          <label
            key={o.id}
            className="cursor-pointer rounded-sm px-3 py-1.5 text-small text-fg-muted transition-colors transition-quick has-checked:bg-surface has-checked:text-fg has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type SwatchProps<T extends string> = {
  options: readonly (Option<T> & { token: string })[];
  value: T;
  onChange: (value: T) => void;
};

export function Swatches<T extends string>({ options, value, onChange }: SwatchProps<T>) {
  return (
    <fieldset>
      <legend className="font-mono text-micro uppercase tracking-wide text-fg-subtle">Accent</legend>
      <div className="mt-2 flex gap-2">
        {options.map((o) => (
          <label
            key={o.id}
            title={o.label}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-transparent transition-colors transition-quick has-checked:border-fg has-focus-visible:outline-2 has-focus-visible:outline-accent"
          >
            <input type="radio" name="pg-accent" value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="sr-only" />
            <span className="sr-only">{o.label}</span>
            <span className="size-6 rounded-full" style={{ background: `var(${o.token})` }} />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type RangeProps = { label: string; min: number; max: number; step: number; value: number; unit: string; onChange: (v: number) => void };

export function Range({ label, min, max, step, value, unit, onChange }: RangeProps) {
  return (
    <label className="block">
      <span className="flex justify-between font-mono text-micro uppercase tracking-wide text-fg-subtle">
        {label}
        <span className="text-fg">
          {value}
          {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-11 w-full cursor-pointer accent-accent"
      />
    </label>
  );
}
