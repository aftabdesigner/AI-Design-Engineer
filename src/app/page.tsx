import { PageTransition } from '@/components/layout/PageTransition';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Hero } from '@/components/sections/Hero';
import { getFeaturedWork } from '@/lib/work';

export default async function HomePage() {
  const work = await getFeaturedWork();

  return (
    <PageTransition>
      <Hero />
      <FeaturedWork work={work} />
    </PageTransition>
  );
}
