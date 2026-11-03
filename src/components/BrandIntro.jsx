import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import './BrandIntro.css';

export default function BrandIntro() {
  const { siteData } = useSiteData();
  const [ref, visible] = useInView();
  const [valRef, valVisible] = useInView();

  return (
    <section className="brand-intro" id="about" aria-label="About Gyan CineArt">
      <div className="container">
        <div ref={ref} className={`brand-intro__content ${visible ? 'brand-intro__content--visible' : ''}`}>
          <h2 className="cinema-heading brand-intro__statement">
            TURNING IDEAS INTO<br />
            STORIES THAT INSPIRE<span className="accent-dot">.</span>
          </h2>
        </div>

        {/* 3 Values */}
        <div ref={valRef} className={`brand-intro__values ${valVisible ? 'brand-intro__values--visible' : ''}`}>
          {siteData.values.map((value, i) => (
            <div
              key={value.title}
              className="brand-intro__value"
              style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
            >
              <h3 className="brand-intro__value-title">{value.title}</h3>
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
