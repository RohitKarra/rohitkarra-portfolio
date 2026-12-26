import { Hero } from '@/components/Hero';
import { SystemsBento } from '@/components/SystemsBento';
import { RunbookLab } from '@/components/RunbookLab';
import { OpenSourceWall } from '@/components/OpenSourceWall';
import { CapabilitiesSection } from '@/components/CapabilitiesSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SystemsBento />
      <RunbookLab />
      <OpenSourceWall />
      <CapabilitiesSection />
      <Footer />
    </>
  );
}
