/** Options for the homepage playground. Colours are token names, never raw values. */

export const accents = [
  { id: 'ember', label: 'Ember', token: '--swatch-ember' },
  { id: 'blue', label: 'Blue', token: '--swatch-blue' },
  { id: 'mint', label: 'Mint', token: '--swatch-mint' },
  { id: 'rose', label: 'Rose', token: '--swatch-rose' },
] as const;

export const densities = [
  { id: 'compact', label: 'Compact', space: 12 },
  { id: 'regular', label: 'Regular', space: 16 },
  { id: 'roomy', label: 'Roomy', space: 20 },
] as const;

export const themes = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const;

export const radius = { min: 0, max: 24, step: 2 } as const;

export type PlaygroundState = {
  theme: (typeof themes)[number]['id'];
  accent: (typeof accents)[number]['id'];
  density: (typeof densities)[number]['id'];
  radius: number;
};

export const initialState: PlaygroundState = { theme: 'light', accent: 'ember', density: 'regular', radius: 14 };
