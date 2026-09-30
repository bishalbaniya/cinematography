import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PersonDetailModal.css';

export default function PersonDetailModal({ person, onClose }) {
  useEffect(() => {
    if (!person) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [person, onClose]);

  if (!person) return null;

  return (
    <div
      className="person-modal__backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="person-modal-name"
    >
      <div
        className="person-modal__card cinematic-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          className="person-modal__close-btn"
          onClick={onClose}
          aria-label="Close profile modal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Modal Header */}
        <div className="person-modal__header">
          <div className="person-modal__avatar-wrap">
            <img
              src={person.image}
              alt={person.alt || person.name}
              className="person-modal__avatar"
            />
            <div className="person-modal__avatar-glow" />
          </div>

          <div className="person-modal__header-meta">
            <div className="label-badge">{person.department}</div>
            <h2 id="person-modal-name" className="cinema-heading person-modal__name">
              {person.name}<span className="accent-dot">.</span>
            </h2>
            <p className="person-modal__role">{person.titleRole || person.role}</p>

            <div className="person-modal__tags">
              <span className="person-modal__tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                {person.location}
              </span>
              <span className="person-modal__tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                {person.experience}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="person-modal__body">
          {/* Extended Biography */}
          <div className="person-modal__section">
            <h3 className="person-modal__section-title">
              <span className="person-modal__title-bullet">✦</span>
              BIOGRAPHY &amp; ARTISTIC BACKGROUND
            </h3>
            <p className="person-modal__bio-text">{person.fullBio || person.shortBio}</p>
          </div>

          {/* Philosophy Blockquote */}
          {person.philosophy && (
            <div className="person-modal__philosophy">
              <div className="person-modal__quote-icon">“</div>
              <blockquote className="person-modal__quote-text">
                {person.philosophy}
              </blockquote>
              <cite className="person-modal__quote-cite">— {person.name}, {person.role}</cite>
            </div>
          )}

          {/* Selected Filmography / Notable Works */}
          {person.selectedWorks && person.selectedWorks.length > 0 && (
            <div className="person-modal__section">
              <h3 className="person-modal__section-title">
                <span className="person-modal__title-bullet">✦</span>
                SELECTED FILMOGRAPHY &amp; KEY CREDITS
              </h3>
              <div className="person-modal__works-grid">
                {person.selectedWorks.map((work) => (
                  <div key={work.title} className="person-modal__work-item">
                    <div className="person-modal__work-top">
                      <span className="person-modal__work-title">{work.title}</span>
                      <span className="person-modal__work-type">{work.type}</span>
                    </div>
                    <span className="person-modal__work-role">Role: {work.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Disciplines & Camera Gear */}
          <div className="person-modal__grid-two">
            {person.disciplines && (
              <div className="person-modal__section">
                <h3 className="person-modal__section-title">
                  <span className="person-modal__title-bullet">✦</span>
                  CORE DISCIPLINES
                </h3>
                <div className="person-modal__pills">
                  {person.disciplines.map((d) => (
                    <span key={d} className="person-modal__pill">{d}</span>
                  ))}
                </div>
              </div>
            )}

            {person.gear && (
              <div className="person-modal__section">
                <h3 className="person-modal__section-title">
                  <span className="person-modal__title-bullet">✦</span>
                  CAMERA &amp; TECHNICAL ARSENAL
                </h3>
                <div className="person-modal__pills person-modal__pills--gear">
                  {person.gear.map((g) => (
                    <span key={g} className="person-modal__pill person-modal__pill--gear">{g}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Awards & Recognition */}
          {person.awards && person.awards.length > 0 && (
            <div className="person-modal__section">
              <h3 className="person-modal__section-title">
                <span className="person-modal__title-bullet">✦</span>
                AWARDS &amp; RECOGNITION
              </h3>
              <ul className="person-modal__awards-list">
                {person.awards.map((award) => (
                  <li key={award} className="person-modal__award-item">
                    <span className="person-modal__award-icon">🏆</span>
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Action Footer */}
        <div className="person-modal__footer">
          <Link
            to="/contact"
            className="btn-gold-primary"
            onClick={onClose}
          >
            <span>DISCUSS COLLABORATION WITH {person.name.split(' ')[0].toUpperCase()}</span>
            <span>→</span>
          </Link>
          <button
            type="button"
            className="btn-gold-outline"
            onClick={onClose}
          >
            <span>CLOSE PROFILE</span>
            <span>✕</span>
          </button>
        </div>
      </div>
    </div>
  );
}
