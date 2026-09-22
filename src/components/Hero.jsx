import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './Hero.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`hero ${loaded ? 'hero--loaded' : ''}`} aria-label="Hero">
      {/* Background image */}
      <div className="hero__bg">
        <img
          src={siteData.hero.image}
          alt={siteData.hero.alt}
          className="hero__bg-img"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      {/* Content */}
      <div className="hero__content container">
        {/* Top tagline */}
        <div className="hero__tagline">
          <span className="hero__tagline-text">{siteData.brand.heroTagline}</span>
        </div>

        {/* Editorial statement — right-aligned */}
        <div className="hero__statement">
          {siteData.brand.heroStatement.map((line, i) => (
            <span
              key={i}
              className="hero__statement-line"
              style={{ transitionDelay: `${0.6 + i * 0.15}s` }}
            >
              {line}
            </span>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="hero__bottom">
          <div className="hero__meta">
            <span className="hero__meta-label label">{siteData.brand.heroSub}</span>
            <span className="hero__meta-locations">Sydney · Kathmandu</span>
          </div>

          <div className="hero__cta-area">
            <Link to="/work" className="hero__cta">
              <span className="hero__cta-text">Explore Our Work</span>
              <span className="hero__cta-arrow">→</span>
            </Link>
            <div className="hero__scroll-hint">
              <span className="hero__scroll-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
