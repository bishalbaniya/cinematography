import { useInView } from '../hooks/useAnimations';
import './ServiceCard.css';

export default function ServiceCard({ service, index = 0 }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`sp-card ${visible ? 'sp-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.1 + (index % 2) * 0.18}s` : '0s' }}
    >
      <div className="sp-card__inner">
        {/* Top bar: Category only - number removed */}
        <div className="sp-card__top">
          <span className="sp-card__category">{service.category}</span>
        </div>

        {/* Title & Tagline */}
        <h2 className="sp-card__title">{service.title}</h2>
        <div className="sp-card__tagline">{service.tagline}</div>

        {/* Summary */}
        <p className="sp-card__summary">{service.summary}</p>

        {/* Visual Capabilities List */}
        <div className="sp-card__capabilities">
          <span className="sp-card__cap-label">CORE CAPABILITIES</span>
          <ul className="sp-card__cap-list">
            {(service.capabilities || []).map((cap, idx) => (
              <li key={idx} className="sp-card__cap-item">
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools & Scope Footer */}
        <div className="sp-card__footer">
          <div className="sp-card__tools">
            <span className="sp-card__tools-lbl">Tools &amp; Standards:</span>
            <div className="sp-card__tools-pills">
              {(service.tools || []).map((t) => (
                <span key={t} className="sp-tool-pill">{t}</span>
              ))}
            </div>
          </div>

          {service.deliveryScope && (
            <div className="sp-card__scope">
              <span className="sp-scope-badge">{service.deliveryScope}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
