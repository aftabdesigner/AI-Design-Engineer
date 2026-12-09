'use client';

import { useState, type CSSProperties } from 'react';
import { accents, densities, initialState, radius, themes, type PlaygroundState } from './config';
import { Range, Segmented, Swatches } from './Controls';
import { PreviewScreen } from './PreviewScreen';

/**
 * Homepage centrepiece: one of my real app screens, rebuilt as a coded component,
 * restyled live by its design tokens. State is four values; the screen only reads
 * CSS variables, so a change is a single style update with no re-layout logic.
 */
export function Playground() {
  const [state, setState] = useState<PlaygroundState>(initialState);
  const set = <K extends keyof PlaygroundState>(key: K) => (value: PlaygroundState[K]) => setState((s) => ({ ...s, [key]: value }));

  const accent = accents.find((a) => a.id === state.accent) ?? accents[0];
  const space = (densities.find((d) => d.id === state.density) ?? densities[1]).space;
  const vars = {
    '--pg-accent': `var(${accent.token})`,
    '--pg-radius': `${state.radius}px`,
    '--pg-space': `${space}px`,
  } as CSSProperties;

  const changed = JSON.stringify(state) !== JSON.stringify(initialState);

  return (
    <section aria-label="Live design playground" className="grid gap-6 sm:grid-cols-[15.5rem_16rem] sm:items-start">
      <div className="pg mx-auto w-[15.5rem]" data-pg-theme={state.theme} style={vars}>
        <div className="aspect-[9/18.5] overflow-hidden rounded-[2rem] border-[6px] border-fg bg-fg shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)]">
          <div className="h-full overflow-hidden rounded-[1.6rem]">
            <PreviewScreen />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <p className="flex items-center gap-2 text-small text-fg-muted">
          <span className="size-2 rounded-full bg-positive" aria-hidden="true" />
          Live. Change the tokens, or tap Clean Now.
        </p>
        <Segmented legend="Theme" name="pg-theme" options={themes} value={state.theme} onChange={set('theme')} />
        <Swatches options={accents} value={state.accent} onChange={set('accent')} />
        <Range label="Radius" unit="px" {...radius} value={state.radius} onChange={set('radius')} />
        <Segmented legend="Density" name="pg-density" options={densities} value={state.density} onChange={set('density')} />

        <div className="rounded-md bg-surface-sunk p-3 font-mono text-micro text-fg-muted" aria-live="polite">
          <p>
            <span className="text-fg-subtle">--accent:</span> var({accent.token});
          </p>
          <p>
            <span className="text-fg-subtle">--radius:</span> {state.radius}px;
          </p>
          <p>
            <span className="text-fg-subtle">--space:</span> {space}px;
          </p>
        </div>

        {changed && (
          <button
            type="button"
            onClick={() => setState(initialState)}
            className="h-11 text-small text-fg-muted underline decoration-border-strong underline-offset-4 hover:text-fg"
          >
            Reset to my design
          </button>
        )}
      </div>
    </section>
  );
}
