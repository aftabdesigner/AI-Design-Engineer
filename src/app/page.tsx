import { PageTransition } from '@/components/layout/PageTransition';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Hero } from '@/components/sections/Hero';
import { Intro } from '@/components/sections/Intro';
import { Lab } from '@/components/sections/Lab';
import { ScreenStrip } from '@/components/sections/ScreenStrip';
import { Testimonials } from '@/components/sections/Testimonials';
import { getFeaturedWork } from '@/lib/work';

export default async function HomePage() {
  const work = await getFeaturedWork();

  return (
    <PageTransition>
      <Hero />
      <Intro />
      <FeaturedWork work={work} />
      <Testimonials />
      <ScreenStrip />
      <Lab />
    </PageTransition>
  );
}
