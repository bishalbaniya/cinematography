import Hero from '../components/Hero';
import ProjectShowcase from '../components/ProjectShowcase';
import ServicesSection from '../components/ServicesSection';
import BrandIntro from '../components/BrandIntro';
import StoriesBeyondBorders from '../components/StoriesBeyondBorders';
import StatsSection from '../components/StatsSection';
import CollaborationSection from '../components/CollaborationSection';
import FinalCTA from '../components/FinalCTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProjectShowcase />
      <ServicesSection />
      <BrandIntro />
      <StoriesBeyondBorders />
      <StatsSection />
      <CollaborationSection />
      <FinalCTA />
    </main>
  );
}
