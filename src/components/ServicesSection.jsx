import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import './ServicesSection.css';

function ServiceCard({ service, index }) {
  const [ref, visible] = useInView();

  return (
    <Card
      ref={ref}
      className={`service-card ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.05 + (index % 3) * 0.08}s` }}
    >
      <CardHeader className="p-0 space-y-2">
        <CardTitle className="service-card__title">{service.title}</CardTitle>
        <CardDescription className="service-card__desc">{service.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export default function ServicesSection() {
  const services = siteData.services || [];

  return (
    <section className="services" id="services" aria-label="Film Production Services Overview">
      <div className="container">
        {/* Section Header */}
        <div className="services__header">
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
        </div>

        {/* 6-Service Balanced 3x2 Editorial Grid */}
        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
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
