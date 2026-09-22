import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import './ServicesSection.css';

// Concise, streamlined summaries without numbering or phase labels
const servicesList = [
  {
    id: 'preproduction',
    title: 'Pre-Production',
    description: 'Script development, visual storyboarding, budgeting, casting, and cross-border location scouting across Australia and Nepal.',
  },
  {
    id: 'production',
    title: 'Production',
    description: 'World-class on-set cinematography, ARRI/RED camera execution, lighting design, and creative direction in any environment.',
  },
  {
    id: 'post-production',
    title: 'Post-Production',
    description: 'Precision editorial montage, DaVinci Resolve color grading, VFX compositing, and Dolby Atmos audio mastering.',
  },
  {
    id: 'talent-crew',
    title: 'Talent & Crew Support',
    description: 'Connecting international productions with seasoned cinematographers, local fixers, and technical crews in Sydney and Kathmandu.',
  },
  {
    id: 'marketing-distribution',
    title: 'Marketing & Distribution',
    description: 'Strategic festival submissions, trailer production, theatrical delivery, and international digital distribution.',
  },
];

function ServiceCard({ service, index, isTopTier }) {
  const [ref, visible] = useInView();

  return (
    <Card
      ref={ref}
      className={`service-card ${isTopTier ? 'service-card--featured' : ''} ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.05 + (index % 3) * 0.08}s` }}
    >
      <CardHeader className="p-0 space-y-2">
        <CardTitle className="service-card__title">{service.title}</CardTitle>
        <div className="service-card__divider" />
        <CardDescription className="service-card__desc">{service.description}</CardDescription>
      </CardHeader>
      <div className="service-card__corner-glow" />
    </Card>
  );
}

export default function ServicesSection() {
  const topTier = servicesList.slice(0, 2);
  const bottomTier = servicesList.slice(2, 5);

  return (
    <section className="services" id="services" aria-label="Film Production Services Overview">
      <div className="container">
        {/* Section Header */}
        <div className="services__header">
          <Badge variant="default">Capabilities</Badge>
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
          <p className="services__lead">
            Full-spectrum film production capabilities across Australia, Nepal, and worldwide.
          </p>
        </div>

        {/* 5-Service Grid: 2 Top + 3 Bottom (Clean list without 01/02 or Phase numbers) */}
        <div className="services__layout">
          <div className="services__row services__row--two">
            {topTier.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} isTopTier={true} />
            ))}
          </div>

          <div className="services__row services__row--three">
            {bottomTier.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i + 2} isTopTier={false} />
            ))}
          </div>
        </div>

        {/* Link to dedicated detailed subpage using shadcn Button */}
        <div className="services__cta-wrap">
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              <span>EXPLORE DETAILED SERVICES PIPELINE</span>
              <span>→</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
