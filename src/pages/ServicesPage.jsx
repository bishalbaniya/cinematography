import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { useInView } from '../hooks/useAnimations';
import { mapServices } from '../data/services';
import ServiceCard from '../components/ServiceCard';
import './ServicesPage.css';

export default function ServicesPage() {
  const { siteData } = useSiteData();
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Services & Production Pipeline — Gyan CineArt';
  }, []);

  const displayServices = mapServices(siteData.services);

  return (
    <main className="services-page">
      {/* 1. Hero Section */}
      <section className="services-hero" aria-label="Services Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`services-hero__content ${heroVisible ? 'services-hero__content--visible' : ''}`}
          >
            <div className="services-hero__badge">
              <span className="services-hero__badge-dot" />
              <span>FULL-SPECTRUM CINEMA PIPELINE</span>
            </div>

            <h1 className="cinema-heading services-hero__title">
              SERVICES &amp; PIPELINE<span className="accent-dot">.</span>
            </h1>

            <p className="services-hero__lead">
              Gyan CineArt operates between Sydney and Kathmandu, delivering specialized film directing, high-altitude cinematography, Unreal Engine virtual production, and international co-productions.
            </p>

            {/* Quick Metrics Bar */}
            <div className="services-hero__metrics-strip">
              <div className="services-metric-item">
                <span className="services-metric-val">ARRI &amp; RED</span>
                <span className="services-metric-lbl">Certified 8K RAW Workflows</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">UE5 ICVFX</span>
                <span className="services-metric-lbl">Virtual Volume Stages</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">DOLBY ATMOS</span>
                <span className="services-metric-lbl">Theatrical DCP Mastering</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">SYDNEY ⇄ KTM</span>
                <span className="services-metric-lbl">Cross-Border Infrastructure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Grid */}
      <section className="services-showcase-section" aria-label="Core Services">
        <div className="container">
          <div className="services-cards-grid">
            {displayServices.map((service, idx) => (
              <ServiceCard key={service.number || idx} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Collaboration CTA */}
      <section className="services-cta-section section" aria-label="Contact and Collaboration">
        <div className="container">
          <div className="services-cta-card">
            <div className="services-cta-content">
              <span className="services-cta-badge">DIRECTORIAL &amp; PRODUCTION COLLABORATION</span>
              <h2 className="cinema-heading services-cta-title">
                BRING YOUR VISION TO SCREEN<span className="accent-dot">.</span>
              </h2>
              <p className="services-cta-desc">
                Whether developing an original screenplay, mounting a remote feature expedition, or planning an Unreal Engine virtual production, our team is ready to collaborate.
              </p>
              <div className="services-cta-actions">
                <Link to="/contact" className="btn-gold-primary">
                  <span>DISCUSS YOUR PRODUCTION</span>
                  <span>→</span>
                </Link>
                <Link to="/portfolio" className="btn-cinema-outline">
                  <span>VIEW SELECTED WORKS</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
