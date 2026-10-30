import Hero from '../components/Hero';
import StatsSection from '../components/StatsSection';
import BrandIntro from '../components/BrandIntro';
import ServicesSection from '../components/ServicesSection';
import ProjectShowcase from '../components/ProjectShowcase';
import CollaborationSection from '../components/CollaborationSection';
import HomeCTA from '../components/HomeCTA';

export default function HomePage() {
  return (
    <main>
      {/* 1. Cinematic Hero */}
      <Hero />

      {/* 2. Stats Bar (Placed right before Creative Vision) */}
      <StatsSection />

      {/* 3. Brand & Creative Philosophy (Creative Vision: TURNING IDEAS INTO STORIES THAT INSPIRE) */}
      <BrandIntro />

      {/* 4. Selected Projects / Featured Filmography (Portfolio) */}
      <ProjectShowcase />

      {/* 5. Australia & Nepal Global Collaboration Hubs */}
      <CollaborationSection />

      {/* 6. What We Do (Film Production Services — placed just before CTA) */}
      <ServicesSection />

      {/* 7. Sleek Home CTA leading to dedicated Contact Page */}
      <HomeCTA />
    </main>
  );
}
