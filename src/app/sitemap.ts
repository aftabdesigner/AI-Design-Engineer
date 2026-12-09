import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getAllWork } from '@/lib/work';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const work = await getAllWork();
  const pages = ['', '/work', '/about', '/cv', '/contact'].map((path) => ({ url: `${site.url}${path}` }));
  const studies = work.map((w) => ({ url: `${site.url}/work/${w.slug}` }));
  return [...pages, ...studies];
}
