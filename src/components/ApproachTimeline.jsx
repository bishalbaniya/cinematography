import { useInView } from '../hooks/useAnimations';
import './ApproachTimeline.css';

export default function ApproachTimeline({ steps = [] }) {
  const [ref, visible] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`about-approach__timeline ${visible ? 'about-approach__timeline--visible' : ''}`}
    >
      <div className="about-approach__grid">
        {steps.map((step, idx) => {
          const stepNumber = step.step || String(idx + 1).padStart(2, '0');

          return (
            <div
              key={stepNumber}
              className="about-step-node"
              style={{ transitionDelay: visible ? `${0.1 + idx * 0.12}s` : '0s' }}
            >
              <div className="about-step-card">
                <div className="about-step-card__top">
                  <span className="about-step-num">{stepNumber}</span>
                </div>
                <h3 className="about-step-title">{step.title}</h3>
                <p className="about-step-desc">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
