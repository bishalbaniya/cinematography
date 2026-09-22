import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import './FinalCTA.css';

export default function FinalCTA() {
  const [ref, visible] = useInView();

  return (
    <section className="final-cta section" aria-label="Start a Conversation">
      <div className="final-cta__bg">
        <div className="final-cta__bg-overlay" />
      </div>

      <div ref={ref} className={`final-cta__content container ${visible ? 'final-cta--visible' : ''}`}>
        <span className="final-cta__label label">Contact</span>

        <h2 className="final-cta__headline">
          <span className="final-cta__headline-line" style={{ transitionDelay: '0.1s' }}>
            Have a Story
          </span>
          <span className="final-cta__headline-line" style={{ transitionDelay: '0.25s' }}>
            to Tell?
          </span>
        </h2>

        <p className="final-cta__sub">
          Let's create something worth remembering.
        </p>

        <Link to="/contact" className="final-cta__btn">
          <span>Start a Conversation</span>
          <span className="final-cta__btn-arrow">→</span>
        </Link>
      </div>
    </section>
  );
}
