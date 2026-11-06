import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import './PersonProfilePage.css';
import { FALLBACK_IMAGE } from '../lib/utils';

export default function PersonProfilePage() {
  const { id } = useParams();
  const { siteData } = useSiteData();

  const people = siteData.people || [];
  const personIndex = people.findIndex((p) => p.id === id);
  const person = people[personIndex];

  const prevPerson = personIndex > 0 ? people[personIndex - 1] : people[people.length - 1];
  const nextPerson = personIndex < people.length - 1 ? people[personIndex + 1] : people[0];

  // Immediately scroll to top whenever the person ID changes (Next / Previous clicks)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [id]);

  useEffect(() => {
    if (person) {
      document.title = `${person.name} — Filmmaker Profile — Gyan CineArt`;
    } else {
      document.title = 'Profile Not Found — Gyan CineArt';
    }
  }, [person]);

  if (!person) {
    return (
      <main className="person-profile-page">
        <div className="container person-profile__not-found">
          <h1 className="cinema-heading person-profile__not-found-title">
            PROFILE NOT FOUND<span className="accent-dot">.</span>
          </h1>
          <p className="person-profile__not-found-text">
            The requested filmmaker profile could not be found.
          </p>
          <Link to="/about" className="btn-gold-primary">
            <span>← RETURN TO TEAM OVERVIEW</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="person-profile-page">
      <div className="container person-profile__container">
        
        {/* Navigation Breadcrumb */}
        <div className="person-profile__nav-bar">
          <Link to="/about" className="person-profile__back-link">
            <span>←</span>
            <span>BACK TO TEAM &amp; CREATIVE VOICES</span>
          </Link>
          <span className="person-profile__nav-role">{person.department || 'Creative Voice'}</span>
        </div>

        {/* 1. Header Hero Area (Editorial Split) */}
        <section className="person-profile__hero">
          {/* Portrait Column */}
          <div className="person-profile__portrait-col">
            <div className="person-profile__portrait-frame">
              <img
                src={person.image || FALLBACK_IMAGE}
                alt={person.alt || person.name}
                className="person-profile__portrait-img"
                fetchPriority="high"
                decoding="async"
            onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = FALLBACK_IMAGE; }}
              />
              <div className="person-profile__portrait-overlay" />
              {person.department && (
                <span className="person-profile__portrait-badge">{person.department}</span>
              )}
            </div>

            {/* Direct Representation Info */}
            {person.contact && (
              <div className="person-profile__contact-box">
                <span className="contact-box__label">REPRESENTATION &amp; CONTACT</span>
                {person.contact.email && (
                  <div className="contact-box__item">
                    <span className="contact-lbl">Email</span>
                    <a href={`mailto:${person.contact.email}`} className="contact-val">{person.contact.email}</a>
                  </div>
                )}
                {person.contact.phone && (
                  <div className="contact-box__item">
                    <span className="contact-lbl">Direct</span>
                    <span className="contact-val">{person.contact.phone}</span>
                  </div>
                )}
                {person.contact.portfolio && (
                  <div className="contact-box__item">
                    <span className="contact-lbl">Portfolio</span>
                    <span className="contact-val">{person.contact.portfolio}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="person-profile__details-col">
            <div className="person-profile__meta-pills">
              {person.department && <span className="profile-pill profile-pill--gold">{person.department}</span>}
              {person.experience && <span className="profile-pill">{person.experience}</span>}
              {person.location && <span className="profile-pill">{person.location}</span>}
            </div>

            <h1 className="cinema-heading person-profile__name">
              {person.name}<span className="accent-dot">.</span>
            </h1>

            <p className="person-profile__role-lead">
              {person.role}
            </p>

            {person.labels && person.labels.length > 0 && (
              <div className="person-profile__labels-wrap">
                {person.labels.map((lbl) => (
                  <span key={lbl} className="person-label-tag">{lbl}</span>
                ))}
              </div>
            )}

            {/* Direct Inquiries CTA */}
            <div className="person-profile__hero-actions">
              <Link to="/contact" className="btn-gold-primary">
                <span>INQUIRE FOR ATTACHMENT</span>
                <span>→</span>
              </Link>
            </div>

            {/* Philosophy / Directorial Approach Callout */}
            {person.approachText && (
              <div className="person-profile__philosophy-callout">
                <span className="philosophy-kicker">{person.approachTitle || "CREATIVE & DIRECTORIAL PHILOSOPHY"}</span>
                <p className="philosophy-text">{person.approachText}</p>
              </div>
            )}
          </div>
        </section>

        {/* 2. Narrative Bio Flow */}
        {person.paragraphs && person.paragraphs.length > 0 && (
          <section className="person-profile__section" aria-label="Filmmaker Narrative Bio">
            <div className="person-profile__section-header">
              <span className="section-eyebrow">BIOGRAPHY &amp; PRACTICE</span>
              <h2 className="person-profile__section-title">THE ARTIST JOURNEY</h2>
            </div>
            <div className="person-profile__bio-flow">
              {person.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`bio-paragraph ${idx === 0 ? 'bio-lead' : ''}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* 3. Selected Projects & Works in Development */}
        <section className="person-profile__credits-section" aria-label="Selected Production Credits">
          <div className="person-profile__section-header">
            <span className="section-eyebrow">FILMOGRAPHY &amp; ACTIVE SLATE</span>
            <h2 className="person-profile__section-title">KEY PRODUCTIONS &amp; RECOGNITION</h2>
          </div>

          <div className="person-profile__credits-grid">
            {/* Feature in development */}
            {person.currentProject && (
              <article className="credit-card credit-card--development">
                <div className="credit-card__top">
                  <span className="credit-card__kicker">FEATURE IN DEVELOPMENT</span>
                  {person.currentProject.status && (
                    <span className="credit-status-badge">{person.currentProject.status}</span>
                  )}
                </div>
                <h3 className="credit-card__title">{person.currentProject.title}</h3>
                <p className="credit-card__role"><strong>Role:</strong> {person.currentProject.role}</p>
                <p className="credit-card__desc">{person.currentProject.desc}</p>
              </article>
            )}

            {/* Feature experience & awards */}
{person.featureExperience && (
              <article className="credit-card">
                <div className="credit-card__top">
                  <span className="credit-card__kicker">FEATURE PRODUCTION</span>
                  <span className="credit-status-badge credit-status-badge--awarded">ACCLAIMED</span>
                </div>
                <h3 className="credit-card__title">{person.featureExperience.title}</h3>
                <p className="credit-card__role"><strong>Credit:</strong> {person.featureExperience.role}</p>
                <p className="credit-card__desc">{person.featureExperience.desc}</p>

                {person.featureExperience.awards && person.featureExperience.awards.length > 0 && (
                  <div className="credit-card__awards">
                    <span className="awards-label">FESTIVAL & INDUSTRY HONORS</span>
                    <div className="awards-tags">
                      {person.featureExperience.awards.map((award) => (
                        <span key={award} className="award-tag">{award}</span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            )}
          </div>
        </section>

        {/* Breakthrough Work + Storytelling Themes Side by Side */}
        {(person.debutWork || person.storytellingThemes) && (
          <section className="person-profile__breakthrough-domains" aria-label="Breakthrough Work and Narrative Themes">
            <div className="breakthrough-domains-grid">
              {person.debutWork && (
                <article className="credit-card">
                  <div className="credit-card__top">
                    <span className="credit-card__kicker">BREAKTHROUGH WORK</span>
                  </div>
                  <h3 className="credit-card__title">{person.debutWork.title}</h3>
                  <p className="credit-card__role"><strong>Role:</strong> {person.debutWork.role}</p>
                  <p className="credit-card__desc">{person.debutWork.desc}</p>
                </article>
              )}
              {person.storytellingThemes && (
                <div className="domain-card">
                  <h3 className="domain-card__title">Storytelling & Narrative Themes</h3>
                  <div className="domain-card__tags">
                    {person.storytellingThemes.map((theme) => (
                      <span key={theme} className="domain-tag">{theme}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Core Disciplines (Technical Capabilities) */}
        {person.skillsExpertise && person.skillsExpertise.length > 0 && (
          <section className="person-profile__domains-section" aria-label="Technical Domains">
            <div className="domains-grid">
              <div className="domain-card">
                <h3 className="domain-card__title">Cinematic & Technical Capabilities</h3>
                <div className="domain-card__tags">
                  {person.skillsExpertise.map((skill) => (
                    <span key={skill} className="domain-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Adjacent Team Member Navigation */}
        <div className="person-profile__footer-nav">
          <Link
            to={`/people/${prevPerson.id}`}
            className="adjacent-link adjacent-link--prev"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-label">← PREVIOUS CREATIVE</span>
            <span className="adjacent-title">{prevPerson.name}</span>
          </Link>
          <Link
            to="/about"
            className="adjacent-center-link"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            TEAM OVERVIEW
          </Link>
          <Link
            to={`/people/${nextPerson.id}`}
            className="adjacent-link adjacent-link--next"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-label">NEXT CREATIVE →</span>
            <span className="adjacent-title">{nextPerson.name}</span>
          </Link>
        </div>

      </div>
    </main>
  );
}
