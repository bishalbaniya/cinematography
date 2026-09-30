import { useState } from 'react';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import PersonDetailModal from './PersonDetailModal';
import './PeopleSection.css';

function PersonCard({ person, reverse = false, onSelect }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`person-card cinematic-card ${reverse ? 'person-card--reverse' : ''} ${visible ? 'person-card--visible' : ''}`}
      onClick={() => onSelect(person)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(person);
        }
      }}
      aria-label={`View full profile of ${person.name}, ${person.role}`}
    >
      {/* Visual Portrait */}
      <div className="person-card__visual">
        <div className="person-card__image-container">
          <img
            src={person.image}
            alt={person.alt || person.name}
            className="person-card__img"
            loading="lazy"
          />
          <div className="person-card__image-overlay" />
          <span className="person-card__badge-role">{person.role}</span>
        </div>
      </div>

      {/* Details Area */}
      <div className="person-card__details" onClick={(e) => e.stopPropagation()}>
        <div className="person-card__top">
          <span className="person-card__category">{person.department}</span>
        </div>

        <h3 className="person-card__title">
          {person.name}
        </h3>

        {/* Specs Metadata */}
        <div className="person-card__specs">
          <div className="person-spec-item">
            <span className="person-spec-label">Role:</span>
            <span className="person-spec-value">{person.titleRole || person.role}</span>
          </div>
          <div className="person-spec-item">
            <span className="person-spec-label">Location:</span>
            <span className="person-spec-value">{person.location}</span>
          </div>
          <div className="person-spec-item">
            <span className="person-spec-label">Experience:</span>
            <span className="person-spec-value">{person.experience}</span>
          </div>
        </div>

        <p className="person-card__desc">{person.shortBio}</p>

        {/* Quick highlight of notable works */}
        {person.selectedWorks && person.selectedWorks.length > 0 && (
          <div className="person-card__works-preview">
            <span className="person-card__works-label">Selected Works:</span>
            <div className="person-card__works-tags">
              {person.selectedWorks.slice(0, 3).map((w) => (
                <span key={w.title} className="person-card__work-tag">
                  {w.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="person-card__actions">
          <button
            type="button"
            className="btn-gold-primary"
            onClick={() => onSelect(person)}
          >
            <span>VIEW FULL PROFILE</span>
            <span>→</span>
          </button>
          <button
            type="button"
            className="btn-gold-outline"
            onClick={() => onSelect(person)}
          >
            <span>DISCIPLINES &amp; GEAR</span>
            <span>✦</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PeopleSection({ showHeader = true, title = 'PEOPLE', badge = 'Creative Team' }) {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const people = siteData.people || [];

  return (
    <section className="people-section section" id="people" aria-label="Creative Team and Key Collaborators">
      <div className="container">
        {showHeader && (
          <div className="people-section__header">
            <div className="label-badge">{badge}</div>
            <h2 className="cinema-heading people-section__title">
              {title}<span className="accent-dot">.</span>
            </h2>
            <p className="people-section__lead">
              The visionary directors, cinematographers, producers, and post-production artists crafting immersive cinematic stories across Nepal, Australia, and worldwide.
            </p>
          </div>
        )}

        {/* People Cards List — matching Featured Work structure */}
        <div className="people-section__list">
          {people.map((person, i) => (
            <PersonCard
              key={person.id}
              person={person}
              reverse={i % 2 === 1}
              onSelect={setSelectedPerson}
            />
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <PersonDetailModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </section>
  );
}
