import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import './ServicesSection.css';

const serviceIcons = {
  preproduction: (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5 19.5 4.5l1.5 3.5-17.5 4.5z" />
      <path d="m8 7.4 1.5 3.5" />
      <path d="m12 6.4 1.5 3.5" />
      <path d="m16 5.4 1.5 3.5" />
      <rect x="3" y="11" width="18" height="10" rx="1.5" />
      <line x1="7" y1="14.5" x2="17" y2="14.5" />
      <line x1="7" y1="17.5" x2="13" y2="17.5" />
    </svg>
  ),
  production: (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  ),
  'post-production': (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="3" width="19" height="13.5" rx="2.5" />
      <path d="M12 16.5v3" />
      <path d="M8.5 19.5h7" />
      <polygon points="10 5.5 15.5 8.5 10 11.5" fill="currentColor" stroke="none" />
      <line x1="5.5" y1="13.2" x2="18.5" y2="13.2" strokeWidth="1.3" />
      <line x1="7.5" y1="11.8" x2="7.5" y2="14.6" strokeWidth="1.3" />
      <line x1="10.5" y1="11.8" x2="10.5" y2="14.6" strokeWidth="1.3" />
      <line x1="13.5" y1="11.8" x2="13.5" y2="14.6" strokeWidth="1.3" />
      <line x1="16.5" y1="11.8" x2="16.5" y2="14.6" strokeWidth="1.3" />
    </svg>
  ),
  'talent-crew': (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <circle cx="12" cy="7" r="2.8" />
      <path d="M7 19c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5v1H7v-1z" />
      <circle cx="6" cy="9" r="2.1" />
      <path d="M2 19c0-2.2 1.6-3.5 3.5-3.5.9 0 1.7.3 2.3.9-.5.8-.8 1.7-.8 2.6v1H2v-1z" />
      <circle cx="18" cy="9" r="2.1" />
      <path d="M17 19c0-.9-.3-1.8-.8-2.6.6-.6 1.4-.9 2.3-.9 1.9 0 3.5 1.3 3.5 3.5v1h-5v-1z" />
    </svg>
  ),
  'marketing-distribution': (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="8.5" width="2.5" height="5" rx="0.8" transform="rotate(-15 3.25 11)" />
      <path d="m4.5 9.5 12.5-5.5a1 1 0 0 1 1.4.9v12.2a1 1 0 0 1-1.4.9L4.5 12.5z" />
      <ellipse cx="18" cy="11" rx="1.6" ry="6.2" transform="rotate(-8 18 11)" />
      <circle cx="18.5" cy="10.8" r="1.5" fill="currentColor" stroke="none" />
      <path d="M6.5 13 5.5 17.5a1.2 1.2 0 0 0 1.2 1.5h1.2" />
      <path d="M8 13.8l-.5 2" />
      <path d="M6 19c-.8 0-1.4.5-1.4 1.2 0 .7.6 1.2 1.4 1.2.8 0 1.4-.5 1.4-1.2" />
    </svg>
  ),
};

function ServiceCard({ service, index, isTopTier }) {
  const [ref, visible] = useInView();

  return (
    <Card
      ref={ref}
      className={`service-card ${isTopTier ? 'service-card--featured' : ''} ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.05 + (index % 3) * 0.08}s` }}
    >
      <div className="service-card__icon" aria-hidden="true">
        {serviceIcons[service.id]}
      </div>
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
  const topTier = siteData.services.slice(0, 2);
  const bottomTier = siteData.services.slice(2, 5);

  return (
    <section className="services" id="services" aria-label="Film Production Services Overview">
      <div className="container">
        {/* Section Header */}
        <div className="services__header">
          <Badge variant="default">Capabilities</Badge>
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
        </div>

        {/* 5-Service Grid: 2 Top Tier + 3 Bottom Tier */}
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

        {/* CTA to detailed services subpage */}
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
