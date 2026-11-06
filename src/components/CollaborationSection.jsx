import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import './CollaborationSection.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function CollaborationSection() {
  const { siteData } = useSiteData();
  const [ref, visible] = useInView();
  const collaboration = siteData.collaboration || {};

  return (
    <section className="collab" aria-label="International Collaboration">
      <div ref={ref} className={`collab__inner container ${visible ? 'collab--visible' : ''}`}>
        <div className="collab__text">
          <h2 className="cinema-heading collab__headline">
            AUSTRALIA<br />
            & NEPAL<span className="accent-dot">.</span>
          </h2>
          <p className="collab__desc">{collaboration.description}</p>

          {/* Location badges styled as glowing cards */}
          <div className="collab__locations">
            {collaboration.locations.map((loc) => (
              <div key={loc.code} className="collab__location">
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

        <div className="collab__image-wrap">
          <img
            src={collaboration.image || FALLBACK_IMAGE}
            alt={collaboration.imageAlt}
            className="collab__img"
            loading="lazy"
            decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
          />
          {/* Decorative overlay with location route badge */}
          <div className="collab__image-overlay">
            <span className="collab__image-overlay-text">SYD ⟷ KTM</span>
            <span className="collab__image-sub">Sydney to Kathmandu</span>
          </div>
        </div>
      </div>
    </section>
  );
}
