import { Link, useNavigate } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import './PeopleSection.css';
import { FALLBACK_IMAGE } from '../lib/utils';

function PersonCard({ person, reverse = false, index = 0 }) {
  const [ref, visible] = useInView();
  const navigate = useNavigate();

  const handleOpenProfile = () => {
    sessionStorage.setItem('about_scroll_pos', String(window.scrollY));
    navigate(`/people/${person.id}`);
  };

  return (
    <article
      ref={ref}
      className={`person-card cinematic-card ${reverse ? 'person-card--reverse' : ''} ${visible ? 'person-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.12 + index * 0.20}s` : '0s' }}
      onClick={handleOpenProfile}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenProfile();
        }
      }}
      aria-label={`View full profile of ${person.name}, ${person.role}`}
    >
      {/* Visual Portrait */}
      <div className="person-card__visual">
        <div className="person-card__image-container">
          <img
            src={person.image || FALLBACK_IMAGE}
            alt={person.alt || person.name}
            className="person-card__img"
            loading="lazy"
            decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
          />
          <div className="person-card__image-overlay" />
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
            onClick={(e) => {
              e.stopPropagation();
              sessionStorage.setItem('about_scroll_pos', String(window.scrollY));
            }}
          >
            <span>VIEW FULL PROFILE</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function PersonMiniCard({ person, index = 0 }) {
  const [ref, visible] = useInView();
  const navigate = useNavigate();

  const handleOpenProfile = () => {
    sessionStorage.setItem('about_scroll_pos', String(window.scrollY));
    navigate(`/people/${person.id}`);
  };

  return (
    <article
      ref={ref}
      className={`person-mini-card ${visible ? 'person-mini-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.12 + index * 0.20}s` : '0s' }}
      onClick={handleOpenProfile}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenProfile();
        }
      }}
      aria-label={`View full profile of ${person.name}, ${person.role}`}
    >
      <div className="person-mini-card__image-wrap">
        <img
          src={person.image || FALLBACK_IMAGE}
          alt={person.alt || person.name}
          className="person-mini-card__img"
          loading="lazy"
          decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
        />
        <div className="person-mini-card__hover-bar" />
      </div>
      <div className="person-mini-card__info">
        <h3 className="person-mini-card__name">{person.name}</h3>
        <p className="person-mini-card__role">{person.titleRole || person.role}</p>
        {person.location && (
          <p className="person-mini-card__location">{person.location}</p>
        )}
      </div>
    </article>
  );
}

export default function PeopleSection({
  showHeader = true,
  title = 'KEY CREATIVE VOICES',
  compact = false,
}) {
  const { siteData } = useSiteData();
  const people = siteData.people || [];

  return (
    <section className="people-section section" id="people" aria-label="Creative Team and Key Collaborators">
      <div className="container">
        {showHeader && (
          <div className="people-section__header">
            <h2 className="cinema-heading people-section__title">
              {title}<span className="accent-dot">.</span>
            </h2>
            <p className="people-section__lead">
              The visionary directors, cinematographers, producers, and post-production artists driving authentic cinematic narratives from script development to global release.
            </p>
          </div>
        )}

        {compact ? (
          <div className="people-section__grid">
            {people.map((person, idx) => (
              <PersonMiniCard key={person.id} person={person} index={idx} />
            ))}
          </div>
        ) : (
          <div className="people-section__list">
            {people.map((person, i) => (
              <PersonCard
                key={person.id}
                person={person}
                reverse={i % 2 === 1}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
