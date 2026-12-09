import { ImageResponse } from 'next/og';
import { site } from './site';

export const ogSize = { width: 1200, height: 630 };

// ImageResponse renders outside the DOM and can't read CSS variables,
// so these mirror the light-theme values in src/styles/tokens.css.
const c = { bg: '#fafaf7', fg: '#17160f', muted: '#57554c', border: '#e4e2d9', accent: '#b93d0c' };

type Props = { eyebrow: string; title: string; detail?: string };

/** One share-card layout for every page: eyebrow, big title, a detail line and the name. */
export function renderOg({ eyebrow, title, detail }: Props) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: c.bg,
          color: c.fg,
          borderTop: `12px solid ${c.accent}`,
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 2, textTransform: 'uppercase', color: c.muted }}>{eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          {detail && <div style={{ display: 'flex', fontSize: 32, color: c.muted }}>{detail}</div>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${c.border}`, paddingTop: 24, fontSize: 26 }}>
          <span>{site.name}</span>
          <span style={{ color: c.muted }}>{site.title}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
