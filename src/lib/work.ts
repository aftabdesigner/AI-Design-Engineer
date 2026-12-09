import 'server-only';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { cache } from 'react';
import type { WorkEntry, WorkMeta } from '@/types/work';

const WORK_DIR = path.join(process.cwd(), 'src/content/work');

/** MDX front-matter is untyped at runtime, so fail the build loudly on a malformed file. */
function assertMeta(slug: string, meta: Partial<WorkMeta> | undefined): asserts meta is WorkMeta {
  const required: (keyof WorkMeta)[] = ['title', 'summary', 'year', 'platform', 'role', 'tools', 'cover', 'order', 'featured'];
  const missing = required.filter((key) => meta?.[key] === undefined);
  if (missing.length) {
    throw new Error(`src/content/work/${slug}.mdx: meta is missing ${missing.join(', ')}`);
  }
}

export async function loadWork(slug: string) {
  const mod = await import(`@/content/work/${slug}.mdx`);
  assertMeta(slug, mod.meta);
  return { Content: mod.default, meta: { ...mod.meta, slug } satisfies WorkEntry };
}

export const getAllWork = cache(async (): Promise<WorkEntry[]> => {
  const files = await readdir(WORK_DIR);
  const slugs = files.filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
  const entries = await Promise.all(slugs.map(async (slug) => (await loadWork(slug)).meta));
  return entries.sort((a, b) => a.order - b.order);
});

export async function getFeaturedWork() {
  return (await getAllWork()).filter((w) => w.featured);
}
