import { ogSize, renderOg } from '@/lib/og';
import { site } from '@/lib/site';

export const alt = `${site.name}, ${site.title}`;
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg({
    eyebrow: `${site.title} · ${site.location}`,
    title: 'I design mobile and AI products, then build them in code.',
    detail: '11M+ Google Play downloads · 65+ apps designed',
  });
}
