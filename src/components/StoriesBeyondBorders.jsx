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
          <span className="stories__label label">Philosophy</span>
          <h2 className="stories__headline">
            <span className="stories__headline-line" style={{ transitionDelay: '0.1s' }}>Stories</span>
            <span className="stories__headline-line" style={{ transitionDelay: '0.25s' }}>Beyond</span>
            <span className="stories__headline-line" style={{ transitionDelay: '0.4s' }}>Borders</span>
          </h2>
          <div className="stories__rule" />
          <p className="stories__desc">
            Every frame is an invitation to see the world differently. 
            We believe in cinema that crosses boundaries — cultural, 
            geographic, and emotional.
          </p>
        </div>

        {/* Image side */}
        <div className="stories__image-wrap">
          <img
            src={siteData.storiesImage}
            alt={siteData.storiesImageAlt}
            className="stories__img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
