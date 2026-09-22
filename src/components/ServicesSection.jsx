import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './ServicesSection.css';

function ServiceCard({ service, index, isTopTier }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`service-card cinematic-card ${isTopTier ? 'service-card--featured' : ''} ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.1 + (index % 3) * 0.1}s` }}
    >
      <div className="service-card__header">
        <div className="service-card__badge">
          <span className="service-card__number">{service.number}</span>
        </div>
        <span className="service-card__phase">PHASE {service.number}</span>
      </div>

      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__subtitle">{service.subtitle}</p>
        <div className="service-card__divider" />
        <p className="service-card__desc">{service.description}</p>
      </div>

      {service.deliverables && (
        <div className="service-card__tags">
          {service.deliverables.map((tag) => (
            <span key={tag} className="service-card__tag">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Subtle glowing corner accent */}
      <div className="service-card__corner-glow" />
    </article>
  );
}

export default function ServicesSection() {
  const [quoteRef, quoteVisible] = useInView();

  // Split into 2 featured core services (top row) and 3 specialized services (bottom row)
  // This guarantees a perfectly balanced 2 + 3 grid with ZERO blank/empty cells!
  const topTier = siteData.services.slice(0, 2);
  const bottomTier = siteData.services.slice(2, 5);

  return (
    <section className="services section" id="services" aria-label="Film Production Services">
      <div className="container">
        {/* Section Header with high-impact popping text */}
        <div className="services__header">
          <div className="label-badge">End-to-End Capabilities</div>
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
          <p className="services__lead">
            Full-spectrum film production and creative execution. From the first spark of script development 
            to global festival and theatrical distribution across Australia, Nepal, and international screens.
          </p>
        </div>

        {/* 5-Service Balanced Editorial Grid — 2 Top Tier + 3 Bottom Tier: NO BLANK SLOTS */}
        <div className="services__layout">
          {/* Top Row: 2 Major Pillars (50% / 50%) */}
          <div className="services__row services__row--two">
            {topTier.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} isTopTier={true} />
            ))}
          </div>

          {/* Bottom Row: 3 Specialized Pillars (33.3% / 33.3% / 33.3%) */}
          <div className="services__row services__row--three">
            {bottomTier.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i + 2} isTopTier={false} />
            ))}
          </div>
        </div>

        {/* Impact & Director Quote from gyancineart.com */}
        <div
          ref={quoteRef}
          className={`services__quote-box cinematic-card ${quoteVisible ? 'services__quote-box--visible' : ''}`}
        >
          <div className="services__quote-icon" aria-hidden="true">“</div>
          <blockquote className="services__quote-text">
            {siteData.brand.directorQuote}
          </blockquote>
          <div className="services__quote-author">
            <cite className="services__author-name">{siteData.brand.directorName}</cite>
            <span className="services__author-title">{siteData.brand.directorTitle}</span>
          </div>
          <div className="services__impact-pill">
            <span>{siteData.brand.impactStatement}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
