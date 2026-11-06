import { Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { mapServices } from '../data/services';
import ServiceCard from './ServiceCard';
import './ServicesSection.css';

export default function ServicesSection() {
  const { siteData } = useSiteData();
  const services = mapServices(siteData.services).slice(0, 4);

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

        {/* 4-Service Editorial Grid */}
        <div className="services__grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id || service.number || i} service={service} index={i} />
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
