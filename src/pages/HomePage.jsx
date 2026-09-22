import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import ServicesSection from '../components/ServicesSection';
import ProjectShowcase from '../components/ProjectShowcase';
import BrandIntro from '../components/BrandIntro';
import CollaborationSection from '../components/CollaborationSection';
import HomeCTA from '../components/HomeCTA';

export default function HomePage() {
  return (
    <main>
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Stats Bar (Moved before What We Do) */}
      <StatsSection />

      {/* 3. What We Do (Film Production Services) */}
      <ServicesSection />

      {/* 4. Selected Projects / Featured Filmography */}
      <ProjectShowcase />

      {/* 5. Brand & Creative Philosophy */}
      <BrandIntro />

      {/* 6. Australia & Nepal Global Collaboration Hubs */}
      <CollaborationSection />

      {/* 7. Sleek Home CTA leading to dedicated Contact Page */}
      <HomeCTA />
    </main>
  );
}
