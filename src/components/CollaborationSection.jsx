import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './CollaborationSection.css';

export default function CollaborationSection() {
  const [ref, visible] = useInView();
  const { collaboration } = siteData;

  return (
    <section className="collab" aria-label="International Collaboration">
      <div ref={ref} className={`collab__inner container ${visible ? 'collab--visible' : ''}`}>
        <div className="collab__text">
          <div className="label-badge">Cross-Border Production</div>
          <h2 className="cinema-heading collab__headline">
            AUSTRALIA<br />
            & NEPAL<span className="accent-dot">.</span>
          </h2>
          <div className="collab__rule" />
          <p className="collab__desc">{collaboration.description}</p>

          {/* Location badges styled as glowing cards */}
          <div className="collab__locations">
            {collaboration.locations.map((loc) => (
              <div key={loc.code} className="collab__location cinematic-card">
                <span className="collab__location-code">{loc.code}</span>
                <div className="collab__location-info">
                  <span className="collab__location-city">{loc.city}</span>
                  <span className="collab__location-country">{loc.country}</span>
                  {loc.role && <span className="collab__location-role">{loc.role}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="collab__image-wrap cinematic-card">
          <img
            src={collaboration.image}
            alt={collaboration.imageAlt}
            className="collab__img"
            loading="lazy"
            decoding="async"
          />
          {/* Decorative overlay with location route badge */}
          <div className="collab__image-overlay">
            <span className="collab__image-overlay-text">SYD ⟷ KTM</span>
            <span className="collab__image-sub">GLOBAL CINEMATOGRAPHY PIPELINE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
