import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './BrandIntro.css';

export default function BrandIntro() {
  const [ref, visible] = useInView();
  const [valRef, valVisible] = useInView();

  return (
    <section className="brand-intro section" id="about" aria-label="About Gyan CineArt">
      <div className="container">
        <div ref={ref} className={`brand-intro__content ${visible ? 'brand-intro__content--visible' : ''}`}>
          <div className="label-badge">Creative Vision</div>

          <h2 className="cinema-heading brand-intro__statement">
            TURNING IDEAS INTO<br />
            STORIES THAT INSPIRE<span className="accent-dot">.</span>
          </h2>

          <div className="brand-intro__divider" />

          <p className="brand-intro__desc">
            {siteData.brand.bio}
          </p>

          <p className="brand-intro__mission">
            <span className="mission-highlight">Our Mission:</span> {siteData.brand.missionStatement}
          </p>
        </div>

        {/* 3 Values with glowing amber cards */}
        <div ref={valRef} className={`brand-intro__values ${valVisible ? 'brand-intro__values--visible' : ''}`}>
          {siteData.values.map((value, i) => (
            <div
              key={value.title}
              className="brand-intro__value cinematic-card"
              style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
            >
              <div className="brand-intro__value-header">
                <span className="brand-intro__value-num">0{i + 1}</span>
                <h3 className="brand-intro__value-title">{value.title}</h3>
              </div>
              <span className="brand-intro__value-tagline">{value.tagline}</span>
              <p className="brand-intro__value-desc">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Link to dedicated About page */}
        <div className="brand-intro__cta-wrap">
          <Link to="/about" className="btn-gold-outline">
            <span>READ FULL PHILOSOPHY &amp; TEAM STORY</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
