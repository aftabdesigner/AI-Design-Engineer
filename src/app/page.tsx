import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Hero } from '@/components/sections/Hero';
import { getFeaturedWork } from '@/lib/work';

export default async function HomePage() {
  const work = await getFeaturedWork();

  return (
    <>
      <Hero />
      <FeaturedWork work={work} />
    </>
  );
}
