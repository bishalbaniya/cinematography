import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import './ServicesSection.css';

const serviceIcons = {
  'screenwriting-dramaturgy': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      <path d="m15 5 3 3" />
    </svg>
  ),
  'directing-performance': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  'cinematography-visuals': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  ),
  'virtual-production': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <circle cx="12" cy="10" r="3" />
      <path d="m5 13 3-3 2 2 4-4 5 5" />
    </svg>
  ),
  'feature-production': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
      <line x1="7" y1="2" x2="7" y2="22" />
      <line x1="17" y1="2" x2="17" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="2" y1="7" x2="7" y2="7" />
      <line x1="2" y1="17" x2="7" y2="17" />
      <line x1="17" y1="17" x2="22" y2="17" />
      <line x1="17" y1="7" x2="22" y2="7" />
    </svg>
  ),
  'commercials-branded': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  'post-production-color': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="2" x2="12" y2="22" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  'co-production-festivals': (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
};

function ServiceCard({ service, index }) {
  const [ref, visible] = useInView();

  return (
    <Card
      ref={ref}
      className={`service-card ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.04 + (index % 4) * 0.06}s` }}
    >
      <div className="service-card__top-meta">
        <div className="service-card__icon" aria-hidden="true">
          {serviceIcons[service.id]}
        </div>
        <span className="service-card__number">{service.number}</span>
      </div>

      <CardHeader className="p-0 space-y-2">
        <span className="service-card__category">{service.category}</span>
        <CardTitle className="service-card__title">{service.title}</CardTitle>
        <p className="service-card__tagline">{service.tagline}</p>
        <div className="service-card__divider" />
        <CardDescription className="service-card__desc">{service.description}</CardDescription>
      </CardHeader>

      {service.tools && (
        <div className="service-card__tools">
          {service.tools.slice(0, 3).map((tool) => (
            <span key={tool} className="service-tool-chip">{tool}</span>
          ))}
        </div>
      )}

      <div className="service-card__corner-glow" />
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
          <div className="label-badge">End-to-End Capabilities</div>
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
          <p className="services__lead">
            Bridging original storytelling, certified RED &amp; ARRI cinematography, Unreal Engine virtual production, and international festival distribution across Australia and Nepal.
          </p>
        </div>

        {/* Dynamic 8-Service Grid */}
        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* CTA to detailed services subpage */}
        <div className="services__cta-wrap">
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              <span>EXPLORE COMPLETE PRODUCTION PIPELINE</span>
              <span>→</span>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
