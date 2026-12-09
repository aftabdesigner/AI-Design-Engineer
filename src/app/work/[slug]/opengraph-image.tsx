import { ogSize, renderOg } from '@/lib/og';
import { loadWork } from '@/lib/work';

export const alt = 'Case study by Aftab Ahmad';
export const size = ogSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { meta } = await loadWork((await params).slug);
  const proof = meta.outcome ? `${meta.outcome.value} ${meta.outcome.label}` : meta.status;

  return renderOg({
    eyebrow: `Case study · ${meta.platform} · ${meta.year}`,
    title: meta.title,
    detail: [meta.role, proof].filter(Boolean).join(' · '),
  });
}
