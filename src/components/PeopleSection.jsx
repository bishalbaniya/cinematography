import { Link, useNavigate } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './PeopleSection.css';

function PersonCard({ person, reverse = false }) {
  const [ref, visible] = useInView();
  const navigate = useNavigate();

  return (
    <article
      ref={ref}
      className={`person-card cinematic-card ${reverse ? 'person-card--reverse' : ''} ${visible ? 'person-card--visible' : ''}`}
      onClick={() => navigate(`/people/${person.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/people/${person.id}`);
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
            decoding="async"
          />
          <div className="person-card__image-overlay" />
          <span className="person-card__badge-role">{person.role}</span>
        </div>
      </div>

      {/* Details Area */}
      <div className="person-card__details" onClick={(e) => e.stopPropagation()}>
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

        {/* Action Button */}
        <div className="person-card__actions">
          <Link
            to={`/people/${person.id}`}
            className="btn-gold-primary"
            onClick={(e) => e.stopPropagation()}
          >
            <span>VIEW FULL PROFILE</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PeopleSection({
  showHeader = true,
  title = 'KEY CREATIVE VOICES',
  badge = 'Directors • Producers • Cinematographers'
}) {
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
              The visionary directors, cinematographers, producers, and post-production artists driving authentic cinematic narratives from script development to global release.
            </p>
          </div>
        )}

        {/* People Cards List */}
        <div className="people-section__list">
          {people.map((person, i) => (
            <PersonCard
              key={person.id}
              person={person}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
