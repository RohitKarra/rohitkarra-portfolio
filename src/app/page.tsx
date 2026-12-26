import { PROJECTS } from '@/data/portfolio';
import { Hero } from '@/components/Hero';
import { ProjectSummary } from '@/components/ProjectSummary';
import { ToolboxMarquee } from '@/components/ToolboxMarquee';
import { ProfileSection } from '@/components/ProfileSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Hero />
      {PROJECTS.map((project, idx) => (
        <ProjectSummary key={project.slug} project={project} id={`project-${idx + 1}`} />
      ))}
      <ToolboxMarquee />
      <ProfileSection />
      <Footer />
    </>
  );
}
