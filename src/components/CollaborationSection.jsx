import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './CollaborationSection.css';

export default function CollaborationSection() {
  const [ref, visible] = useInView();
  const { collaboration } = siteData;

  return (
    <section className="collab section" aria-label="International Collaboration">
      <div ref={ref} className={`collab__inner container ${visible ? 'collab--visible' : ''}`}>
        <div className="collab__text">
          <span className="collab__label label">International Collaboration</span>
          <h2 className="collab__headline">
            {collaboration.headline.map((line, i) => (
              <span key={i} className="collab__headline-line">{line}</span>
            ))}
          </h2>
          <div className="collab__rule" />
          <p className="collab__desc">{collaboration.description}</p>

          {/* Location badges */}
          <div className="collab__locations">
            {collaboration.locations.map((loc) => (
              <div key={loc.code} className="collab__location">
                <span className="collab__location-code">{loc.code}</span>
                <div className="collab__location-info">
                  <span className="collab__location-city">{loc.city}</span>
                  <span className="collab__location-country">{loc.country}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="collab__image-wrap">
          <img
            src={collaboration.image}
            alt={collaboration.imageAlt}
            className="collab__img"
            loading="lazy"
          />
          {/* Decorative overlay with location text */}
          <div className="collab__image-overlay">
            <span className="collab__image-overlay-text">SYD — KTM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
