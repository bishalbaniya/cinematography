import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import ProjectShowcase from '../components/ProjectShowcase';
import BrandIntro from '../components/BrandIntro';
import StoriesBeyondBorders from '../components/StoriesBeyondBorders';
import StatsSection from '../components/StatsSection';
import CollaborationSection from '../components/CollaborationSection';
import FinalCTA from '../components/FinalCTA';

export default function HomePage() {
  return (
    <main>
      {/* 1. Cinematic Hero with floating particles & bold statement */}
      <Hero />

      {/* 2. What We Do (Film Production Services) — Placed on top before Selected Projects */}
      <ServicesSection />

      {/* 3. Selected Projects / Featured Filmography */}
      <ProjectShowcase />

      {/* 4. Brand & Creative Philosophy */}
      <BrandIntro />

      {/* 5. Stories Beyond Borders — Australia & Nepal */}
      <StoriesBeyondBorders />

      {/* 6. Proven Stats with Clapper, Camera, Trophy, Globe icons */}
      <StatsSection />

      {/* 7. Australia & Nepal Global Collaboration Hubs */}
      <CollaborationSection />

      {/* 8. "Let's Create Something Amazing" Contact Form & Info */}
      <FinalCTA />
    </main>
  );
}
