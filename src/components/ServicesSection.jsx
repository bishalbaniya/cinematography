import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import './ServicesSection.css';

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
