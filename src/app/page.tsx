import { Hero } from '@/components/Hero';
import { SystemsBento } from '@/components/SystemsBento';
import { OpenSourceWall } from '@/components/OpenSourceWall';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SystemsBento />
      <OpenSourceWall />
      <CapabilitiesSection />
      <Footer />
    </>
  );
}
