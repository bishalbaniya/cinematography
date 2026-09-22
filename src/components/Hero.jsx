import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './Hero.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={`hero ${loaded ? 'hero--loaded' : ''}`} aria-label="Hero">
      {/* Background image with cinematic warm lighting */}
      <div className="hero__bg">
        <img
          src={siteData.hero.image}
          alt={siteData.hero.alt}
          className="hero__bg-img"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      {/* Hero Content */}
      <div className="hero__content container">
        {/* Top Tagline Badge */}
        <div className="hero__tagline">
          <div className="label-badge">
            <span>{siteData.brand.heroTagline}</span>
          </div>
        </div>

        {/* Massive Bold Popping Statement */}
        <div className="hero__statement">
          <h1 className="hero__statement-lines">
            {siteData.brand.heroStatement.map((line, i) => (
              <span
                key={i}
                className="hero__statement-line"
                style={{ transitionDelay: `${0.3 + i * 0.15}s` }}
              >
                {line}
              </span>
            ))}
          </h1>
        </div>

        {/* Bottom Bar: Meta info & Action Buttons */}
        <div className="hero__bottom">
          <div className="hero__meta">
            <span className="hero__meta-sub">{siteData.brand.heroSub}</span>
            <div className="hero__meta-locations">
              <span className="location-indicator" />
              <span>Sydney (SYD) &amp; Kathmandu (KTM)</span>
            </div>
          </div>

          <div className="hero__actions">
            <a href="#services" className="btn-gold-primary">
              <span>WHAT WE DO</span>
              <span>↓</span>
            </a>
            <Link to="/work" className="btn-gold-outline">
              <span>EXPLORE WORK</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
