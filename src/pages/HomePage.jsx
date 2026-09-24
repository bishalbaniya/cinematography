import Hero from '../components/Hero';
import BrandIntro from '../components/BrandIntro';
import StatsSection from '../components/StatsSection';
import ServicesSection from '../components/ServicesSection';
import ProjectShowcase from '../components/ProjectShowcase';
import CollaborationSection from '../components/CollaborationSection';
import HomeCTA from '../components/HomeCTA';

export default function HomePage() {
  return (
    <main>
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Brand & Creative Philosophy (About Section - moved after Home) */}
      <BrandIntro />

      {/* 3. Stats Bar */}
      <StatsSection />

      {/* 4. What We Do (Film Production Services) */}
      <ServicesSection />

      {/* 5. Selected Projects / Featured Filmography (Portfolio) */}
      <ProjectShowcase />

      {/* 6. Australia & Nepal Global Collaboration Hubs */}
      <CollaborationSection />

      {/* 7. Sleek Home CTA leading to dedicated Contact Page */}
      <HomeCTA />
    </main>
  );
}
