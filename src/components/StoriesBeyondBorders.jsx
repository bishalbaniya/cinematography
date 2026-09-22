import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './StoriesBeyondBorders.css';

export default function StoriesBeyondBorders() {
  const [ref, visible] = useInView();

  return (
    <section className="stories section" aria-label="Stories Beyond Borders">
      <div ref={ref} className={`stories__inner container ${visible ? 'stories--visible' : ''}`}>
        {/* Typography side */}
        <div className="stories__text">
          <div className="label-badge">Global Vision</div>
          
          <h2 className="cinema-heading stories__headline">
            STORIES BEYOND<br />
            BORDERS<span className="accent-dot">.</span>
          </h2>

          <div className="stories__rule" />

          <p className="stories__lead">
            Every frame is an invitation to see the world differently. We believe in cinema that transcends 
            boundaries — cultural, geographic, and emotional.
          </p>

          <p className="stories__desc">
            Whether filming in remote Himalayan peaks at 3,000 meters in Jumla or operating in Sydney's top virtual 
            production stages, our commitment is capturing stories that speak with absolute emotional authenticity.
          </p>

          <div className="stories__highlights">
            <div className="stories__highlight-item">
              <span className="highlight-bullet">✦</span>
              <span>Human-Centric Neorealism</span>
            </div>
            <div className="stories__highlight-item">
              <span className="highlight-bullet">✦</span>
              <span>High-Tech Virtual Production</span>
            </div>
            <div className="stories__highlight-item">
              <span className="highlight-bullet">✦</span>
              <span>Arthouse to Commercial Mastery</span>
            </div>
          </div>
        </div>

        {/* Image side */}
        <div className="stories__image-wrap cinematic-card">
          <img
            src={siteData.storiesImage}
            alt={siteData.storiesImageAlt}
            className="stories__img"
            loading="lazy"
          />
          <div className="stories__image-badge">
            <span className="stories__badge-title">CINEMATOGRAPHY WITHOUT BORDERS</span>
            <span className="stories__badge-sub">Australia · Nepal · Worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
}
