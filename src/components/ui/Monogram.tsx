import type { SVGProps } from 'react';

/**
 * The "AA" brand mark: two A's sharing one crossbar, drawn as strokes so it
 * stays crisp from 16px favicon to share image. Inherits colour from text.
 */
export function Monogram({ size = 28, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="none" aria-hidden="true" {...props}>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 23 11.25 9h1.5L17.5 23M14.5 23 19.25 9h1.5L25.5 23M8.6 18h14.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
