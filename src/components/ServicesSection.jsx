import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import './ServicesSection.css';

function ServiceCard({ service, index }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`service-card ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.12 + (index % 3) * 0.18}s` : '0s' }}
    >
      <div className="service-card__inner">
        <div className="service-card__top">
          <span className="service-card__number">{service.number || String(index + 1).padStart(2, '0')}</span>
          {service.discipline && (
            <span className="service-card__discipline">{service.discipline}</span>
          )}
        </div>

        <h3 className="service-card__title">{service.title}</h3>
        <p className="service-card__desc">{service.description}</p>

        {service.highlights && service.highlights.length > 0 && (
          <div className="service-card__tags">
            {service.highlights.map((tag) => (
              <span key={tag} className="service-card__tag">
                <span className="tag-spark">✦</span> {tag}
              </span>
            ))}
          </div>
        )}

        <div className="service-card__action">
          <Link to="/services" className="service-card__link">
            <span>Explore discipline</span>
            <span className="service-card__arrow">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  const { siteData } = useSiteData();
  const services = siteData.services || [];

  return (
    <section className="services" id="services" aria-label="Film Production Services Overview">
      <div className="container">
        {/* Section Header */}
        <div className="services__header">
          <div className="services__eyebrow">
            <span className="services__eyebrow-dot" />
            <span>FULL-SPECTRUM FILM PRODUCTION</span>
          </div>
          <h2 className="cinema-heading services__title">
            WHAT WE DO<span className="accent-dot">.</span>
          </h2>
          <p className="services__subtitle">
            End-to-end cinematic craft spanning high-altitude 8K capture, Unreal Engine 5 virtual volumes, and calibrated Dolby Atmos mastering.
          </p>
        </div>

        {/* 6-Service Balanced Editorial Grid */}
        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id || i} service={service} index={i} />
          ))}
        </div>

        {/* CTA to detailed services subpage */}
        <div className="services__cta-wrap">
          <Link to="/services" className="btn-gold-primary">
            <span>EXPLORE DETAILED SERVICES PIPELINE</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
