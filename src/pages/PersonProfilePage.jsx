import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './PersonProfilePage.css';

export default function PersonProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleClose = () => {
    // If user opened profile from about page, go back to preserve history / scroll
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/about');
    }
  };

  const person = siteData.people?.find((p) => p.id === id);

  useEffect(() => {
    if (person) {
      document.title = `${person.name} — Gyan CineArt`;
    } else {
      document.title = 'Profile Not Found — Gyan CineArt';
    }
  }, [person]);

  if (!person) {
    return (
      <main className="person-profile-page">
        <div className="container person-profile__not-found cinematic-card">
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
      {/* Main Full-Page Profile Content */}
      <div className="container person-profile__container">

        {/* 1. Header Hero Area */}
        <div className="person-profile__hero">
          <div className="person-profile__hero-info">
            <div className="person-profile__eyebrow">
              <span className="person-profile__eyebrow-pill">{person.department || 'Cinema Artist'}</span>
              {person.experience && (
                <span className="person-profile__eyebrow-exp">{person.experience}</span>
              )}
              {person.location && (
                <span className="person-profile__eyebrow-loc">{person.location}</span>
              )}
            </div>

            <h1 className="cinema-heading person-profile__name">
              {person.name}<span className="accent-dot">.</span>
            </h1>

            <div className="person-profile__subtitles">
              <span className="person-profile__role-main">{person.role}</span>
            </div>

            {person.labels && person.labels.length > 0 && (
              <div className="person-profile__labels-row">
                {person.labels.map((lbl) => (
                  <span key={lbl} className="person-profile__label-tag">{lbl}</span>
                ))}
              </div>
            )}
          </div>

          {/* Portrait Image */}
          <div className="person-profile__portrait-wrap">
            <div className="person-profile__portrait-backdrop-glow" />
            <div className="person-profile__portrait-card">
              <img
                src={person.image}
                alt={person.alt || person.name}
                className="person-profile__portrait-img"
                fetchPriority="high"
                decoding="async"
              />
              <div className="person-profile__portrait-gradient-overlay" />
              <div className="person-profile__portrait-glow" />
              {person.department && (
                <div className="person-profile__portrait-corner-badge">
                  <span>{person.department}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Narrative Bio Story (Below picture without any heading for deep multi-paragraph reading) */}
        {person.paragraphs && person.paragraphs.length > 0 && (
          <section className="person-profile__bio-story" aria-label="Filmmaker Biography & Narrative">
            <div className="person-profile__bio-flow">
              {person.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={`person-profile__bio-p ${idx === 0 ? 'person-profile__bio-p--lead' : ''}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </section>
        )}

        {/* 2. Creative / Director's Approach */}
        {person.approachText && (
          <section className="person-profile__card cinematic-card person-profile__approach-card">
            <div className="person-profile__card-header">
              <div className="person-profile__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
                  <polyline points="17 2 12 7 7 2"></polyline>
                </svg>
              </div>
              <h2 className="person-profile__card-title">{person.approachTitle || "DIRECTOR'S APPROACH"}</h2>
            </div>
            <p className="person-profile__approach-text">{person.approachText}</p>
          </section>
        )}

        {/* 3. Current Project */}
        {person.currentProject && (
          <section className="person-profile__card cinematic-card person-profile__project-card">
            <div className="person-profile__card-header">
              <div className="person-profile__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
                  <circle cx="12" cy="13" r="3"></circle>
                </svg>
              </div>
              <div>
                <span className="person-profile__section-eyebrow">FEATURE IN DEVELOPMENT</span>
                <h2 className="person-profile__card-title">{person.currentProject.title}</h2>
              </div>
              {person.currentProject.status && (
                <span className="person-profile__status-badge">{person.currentProject.status}</span>
              )}
            </div>
            <p className="person-profile__project-role">
              <span className="person-profile__role-tag">ROLE &amp; RESPONSIBILITY:</span> {person.currentProject.role}
            </p>
            <p className="person-profile__project-desc">{person.currentProject.desc}</p>
          </section>
        )}

        {/* 4. Feature Film Experience & Accolades */}
        {person.featureExperience && (
          <section className="person-profile__card cinematic-card person-profile__feature-card">
            <div className="person-profile__card-header">
              <div className="person-profile__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                  <line x1="7" y1="2" x2="7" y2="22"></line>
                  <line x1="17" y1="2" x2="17" y2="22"></line>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <line x1="2" y1="7" x2="7" y2="7"></line>
                  <line x1="2" y1="17" x2="7" y2="17"></line>
                  <line x1="17" y1="17" x2="22" y2="17"></line>
                  <line x1="17" y1="7" x2="22" y2="7"></line>
                </svg>
              </div>
              <div>
                <span className="person-profile__section-eyebrow">FEATURE FILM &amp; PRODUCTION CREDITS</span>
                <h2 className="person-profile__card-title">{person.featureExperience.title}</h2>
              </div>
            </div>
            <p className="person-profile__project-role">
              <span className="person-profile__role-tag">CREDIT:</span> {person.featureExperience.role}
            </p>
            <p className="person-profile__project-desc">{person.featureExperience.desc}</p>

            {/* Awards Laurels */}
            {person.featureExperience.awards && person.featureExperience.awards.length > 0 && (
              <div className="person-profile__laurels-wrap">
                <span className="person-profile__laurels-title">ACCOLADES &amp; FESTIVAL RECOGNITION</span>
                <div className="person-profile__laurels-grid">
                  {person.featureExperience.awards.map((award) => (
                    <div key={award} className="person-profile__laurel-item">
                      <span className="person-profile__laurel-icon">✦</span>
                      <span className="person-profile__laurel-text">{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* 5. Debut Documentary / Benchmark Work */}
        {person.debutWork && (
          <section className="person-profile__card cinematic-card person-profile__debut-card">
            <div className="person-profile__card-header">
              <div className="person-profile__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <div>
                <span className="person-profile__section-eyebrow">{person.debutWork.role}</span>
                <h2 className="person-profile__card-title">{person.debutWork.title}</h2>
              </div>
            </div>
            <p className="person-profile__project-desc">{person.debutWork.desc}</p>
          </section>
        )}

        {/* 6. Two-Column Grid: Themes & Skills */}
        <div className="person-profile__two-col">
          {/* Storytelling Themes */}
          {person.storytellingThemes && (
            <section className="person-profile__card cinematic-card">
              <div className="person-profile__card-header">
                <div className="person-profile__icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
                <div>
                  <span className="person-profile__section-eyebrow">CORE NARRATIVE FOCUS</span>
                  <h2 className="person-profile__card-title">STORYTELLING THEMES</h2>
                </div>
              </div>
              <div className="person-profile__themes-cloud">
                {person.storytellingThemes.map((theme) => (
                  <div key={theme} className="person-profile__theme-chip">
                    <span className="person-profile__theme-icon">✧</span>
                    <span>{theme}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills & Expertise */}
          {person.skillsExpertise && (
            <section className="person-profile__card cinematic-card">
              <div className="person-profile__card-header">
                <div className="person-profile__icon-badge">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
                    <polyline points="17 2 12 7 7 2"></polyline>
                  </svg>
                </div>
                <div>
                  <span className="person-profile__section-eyebrow">DISCIPLINES &amp; PRODUCTION CRAFT</span>
                  <h2 className="person-profile__card-title">SKILLS &amp; EXPERTISE</h2>
                </div>
              </div>
              <div className="person-profile__craft-grid">
                {person.skillsExpertise.map((skill) => (
                  <div key={skill} className="person-profile__craft-item">
                    <span className="person-profile__craft-marker">✦</span>
                    <span className="person-profile__craft-name">{skill}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 7. Education & Credentials */}
        {person.education && (
          <section className="person-profile__card cinematic-card person-profile__education-card">
            <div className="person-profile__card-header">
              <div className="person-profile__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <div>
                <span className="person-profile__section-eyebrow">EDUCATION &amp; CREDENTIALS</span>
                <h2 className="person-profile__card-title">{person.education}</h2>
              </div>
            </div>
          </section>
        )}

        {/* 8. Contact & Location Meta Bar */}
        {person.contact && (
          <div className="person-profile__contact-bar">
            <div className="person-profile__contact-item">
              <span className="person-profile__contact-label">EMAIL:</span>
              <a href={`mailto:${person.contact.email}`} className="person-profile__contact-val">
                {person.contact.email}
              </a>
            </div>
            <div className="person-profile__contact-item">
              <span className="person-profile__contact-label">PORTFOLIO:</span>
              <span className="person-profile__contact-val">{person.contact.portfolio}</span>
            </div>
            <div className="person-profile__contact-item">
              <span className="person-profile__contact-label">LOCATION:</span>
              <span className="person-profile__contact-val">{person.contact.location}</span>
            </div>
          </div>
        )}

        {/* 9. Bottom Navigation Actions */}
        <div className="person-profile__bottom-actions">
          <button
            type="button"
            className="btn-gold-primary"
            onClick={handleClose}
          >
            <span>← RETURN TO ABOUT &amp; TEAM</span>
          </button>
          <Link
            to="/contact"
            className="btn-cinema-outline"
          >
            <span>COLLABORATE WITH {person.name.toUpperCase()} →</span>
          </Link>
        </div>

      </div>
    </main>
  );
}
