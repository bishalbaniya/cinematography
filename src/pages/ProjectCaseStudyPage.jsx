import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import './ProjectCaseStudyPage.css';

// SVG Icons matching PersonProfilePage
const Icons = {
  Clapper: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4Z"/>
      <path d="m4 11 2.3-4.6A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.8 1.1L20 11H4Z"/>
      <path d="m6.5 5 3 6"/>
      <path d="m11.5 5 3 6"/>
      <path d="m16.5 5 2.5 5"/>
    </svg>
  ),
  Camera: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  ),
  Trophy: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/>
      <path d="M10 14.66V17c0 .55-.45 1-1 1H7v2h10v-2h-2c-.55 0-1-.45-1-1v-2.34"/>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
    </svg>
  ),
  Pin: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Film: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
      <line x1="7" y1="2" x2="7" y2="22"/>
      <line x1="17" y1="2" x2="17" y2="22"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <line x1="2" y1="7" x2="7" y2="7"/>
      <line x1="2" y1="17" x2="7" y2="17"/>
      <line x1="17" y1="17" x2="22" y2="17"/>
      <line x1="17" y1="7" x2="22" y2="7"/>
    </svg>
  ),
  Play: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),
  Close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
};

export default function ProjectCaseStudyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showTrailer, setShowTrailer] = useState(false);

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/portfolio');
    }
  };

  const project = siteData.projects?.find((p) => p.id === id);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study & Film Production — Gyan CineArt`;
    } else {
      document.title = 'Project Not Found — Gyan CineArt';
    }
  }, [project]);

  if (!project) {
    return (
      <main className="project-study-page">
        <div className="container project-study__not-found cinematic-card">
          <h1 className="cinema-heading project-study__not-found-title">
            PROJECT NOT FOUND<span className="accent-dot">.</span>
          </h1>
          <p className="project-study__not-found-text">
            The requested film production or case study could not be found.
          </p>
          <Link to="/portfolio" className="btn-gold-primary">
            <span>← RETURN TO PORTFOLIO</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="project-study-page">
      {/* Dynamic Floating Ambient Random Lights */}
      <div className="project-study-ambient-glow project-study-ambient-glow--1" aria-hidden="true" />
      <div className="project-study-ambient-glow project-study-ambient-glow--2" aria-hidden="true" />
      <div className="project-study-ambient-glow project-study-ambient-glow--3" aria-hidden="true" />

      {/* Top Navigation & Breadcrumb Bar (Identical to People Full View) */}
      <div className="project-study__top-bar">
        <div className="container project-study__top-bar-inner">
          <button
            type="button"
            className="project-study__back-link"
            onClick={handleClose}
          >
            <span className="back-arrow">←</span>
            <span>BACK TO PORTFOLIO</span>
          </button>

          <div className="project-study__top-actions">
            <button
              type="button"
              className="project-study__trailer-btn"
              onClick={() => setShowTrailer(true)}
            >
              <Icons.Play />
              <span>PREVIEW REEL</span>
            </button>

            <button
              type="button"
              className="project-study__close-action"
              onClick={handleClose}
              aria-label="Close project view and return to portfolio"
            >
              <span>✕ CLOSE</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Full-Page Case Study Content (matching PersonProfilePage layout) */}
      <div className="container project-study__container">

        {/* 1. Header Hero Area */}
        <div className="project-study__hero">
          <div className="project-study__hero-info">
            <div className="project-study__eyebrow">
              <span className="project-study__eyebrow-pill">{project.category}</span>
              {project.year && (
                <span className="project-study__eyebrow-year">{project.year}</span>
              )}
              {project.runtime && (
                <span className="project-study__eyebrow-runtime">⏱ {project.runtime}</span>
              )}
              {project.location && (
                <span className="project-study__eyebrow-loc">📍 {project.location}</span>
              )}
            </div>

            <h1 className="cinema-heading project-study__name">
              {project.title}<span className="accent-dot">.</span>
            </h1>

            <div className="project-study__subtitles">
              <span className="project-study__role-main">{project.role}</span>
            </div>

            {project.tools && project.tools.length > 0 && (
              <div className="project-study__labels-row">
                {project.tools.map((t) => (
                  <span key={t} className="project-study__label-tag">{t}</span>
                ))}
              </div>
            )}

            {/* Narrative Core Paragraphs */}
            <div className="project-study__bio-paragraphs">
              <p className="project-study__bio-p project-study__bio-p--lead">
                {project.description}
              </p>
            </div>

            {/* Quick Actions Strip */}
            <div className="project-study__hero-actions">
              <Link to="/contact" className="btn-gold-primary">
                <span>INQUIRE ABOUT THIS PRODUCTION</span>
                <span>→</span>
              </Link>
              <button
                type="button"
                className="btn-cinema-outline"
                onClick={() => setShowTrailer(true)}
              >
                <Icons.Play />
                <span>WATCH PREVIEW REEL</span>
              </button>
            </div>
          </div>

          {/* Project Poster Visual with Glow (Matching PersonProfile portrait) */}
          <div className="project-study__portrait-wrap">
            <div className="project-study__portrait-backdrop-glow" />
            <div className="project-study__portrait-card">
              <img
                src={project.image}
                alt={project.alt || project.title}
                className="project-study__portrait-img"
                style={{ objectPosition: project.imagePosition || 'center' }}
                fetchPriority="high"
                decoding="async"
              />
              <div className="project-study__portrait-gradient-overlay" />
              <div className="project-study__portrait-glow" />
              <div className="project-study__portrait-corner-badge">
                <span>{project.tag || project.category}</span>
              </div>
              <span className="project-study__portrait-number">{project.number}</span>
            </div>
          </div>
        </div>

        {/* 2. Key Production Metadata Grid Card */}
        <section className="project-study__card cinematic-card project-study__specs-card">
          <div className="project-study__card-header">
            <div className="project-study__icon-badge">
              <Icons.Clapper />
            </div>
            <div>
              <span className="project-study__section-eyebrow">PRODUCTION OVERVIEW &amp; CREDITS</span>
              <h2 className="project-study__card-title">KEY PRODUCTION SPECIFICATIONS</h2>
            </div>
          </div>

          <div className="project-study__specs-grid">
            {project.director && (
              <div className="project-study__spec-box">
                <span className="spec-box-lbl">DIRECTOR</span>
                <span className="spec-box-val">{project.director}</span>
              </div>
            )}
            {project.producer && (
              <div className="project-study__spec-box">
                <span className="spec-box-lbl">PRODUCER / STUDIO</span>
                <span className="spec-box-val">{project.producer}</span>
              </div>
            )}
            {project.location && (
              <div className="project-study__spec-box">
                <span className="spec-box-lbl">LOCATION / REGION</span>
                <span className="spec-box-val">{project.location}</span>
              </div>
            )}
            {project.cameraOptics && (
              <div className="project-study__spec-box">
                <span className="spec-box-lbl">CAMERA &amp; OPTICS</span>
                <span className="spec-box-val">{project.cameraOptics}</span>
              </div>
            )}
          </div>
        </section>

        {/* 3. Directorial & Technical Execution Card */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="project-study__card cinematic-card project-study__execution-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Film />
              </div>
              <div>
                <span className="project-study__section-eyebrow">CINEMATOGRAPHY &amp; FIELD PRACTICE</span>
                <h2 className="project-study__card-title">DIRECTORIAL &amp; TECHNICAL EXECUTION</h2>
              </div>
            </div>

            <div className="project-study__highlights-list">
              {project.highlights.map((h, i) => (
                <div key={i} className="project-study__highlight-item">
                  <span className="highlight-marker">✦</span>
                  <span className="highlight-text">{h}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Critical Acclaim & Industry Impact Card */}
        {project.impact && (
          <section className="project-study__card cinematic-card project-study__impact-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Trophy />
              </div>
              <div>
                <span className="project-study__section-eyebrow">INDUSTRY RECOGNITION &amp; AWARDS</span>
                <h2 className="project-study__card-title">CRITICAL ACCLAIM &amp; ACCOLADES</h2>
              </div>
            </div>

            <div className="project-study__impact-box">
              <p className="impact-main-text">{project.impact}</p>
            </div>
          </section>
        )}

        {/* 5. DEDICATED BEHIND THE SCENES & ON-SET FIELD PHOTOGRAPHY */}
        {project.btsGallery && project.btsGallery.length > 0 && (
          <section className="project-study__card cinematic-card project-study__bts-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Camera />
              </div>
              <div>
                <span className="project-study__section-eyebrow">PRODUCTION STILLS &amp; FIELD RIGGING</span>
                <h2 className="project-study__card-title">BEHIND THE SCENES &amp; FIELD PHOTOGRAPHY</h2>
              </div>
            </div>

            <p className="project-study__bts-intro">
              Authentic on-set documentary photography capturing field camera packages, lighting rigs, direct rehearsals, and location logistics.
            </p>

            <div className="project-study__bts-gallery">
              {project.btsGallery.map((item, btsIdx) => (
                <div key={btsIdx} className="project-study__bts-photo-card cinematic-card">
                  <div className="project-study__bts-photo-wrap">
                    <img src={item.src} alt={item.caption || project.title} loading="lazy" decoding="async" />
                  </div>
                  {item.caption && (
                    <div className="project-study__bts-caption-box">
                      <span className="project-study__bts-caption-title">{item.caption}</span>
                      {item.sub && (
                        <span className="project-study__bts-caption-sub">{item.sub}</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. Tools, Pipeline & Standards Card */}
        {project.tools && project.tools.length > 0 && (
          <section className="project-study__card cinematic-card project-study__tools-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Clapper />
              </div>
              <div>
                <span className="project-study__section-eyebrow">CINEMA TECHNOLOGY &amp; WORKFLOW</span>
                <h2 className="project-study__card-title">TECHNICAL PIPELINE &amp; STANDARDS</h2>
              </div>
            </div>

            <div className="project-study__tools-cloud">
              {project.tools.map((tool) => (
                <div key={tool} className="project-study__tool-chip">
                  <span className="tool-chip-spark">✦</span>
                  <span className="tool-chip-label">{tool}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. Collaboration & Next Project Call to Action Banner */}
        <section className="project-study__cta-card cinematic-card">
          <div className="project-study__cta-content">
            <div className="project-study__cta-badge">DIRECTORIAL &amp; CINEMATOGRAPHY COLLABORATION</div>
            <h2 className="cinema-heading project-study__cta-title">
              READY TO BRING YOUR STORY TO LIFE<span className="accent-dot">?</span>
            </h2>
            <p className="project-study__cta-desc">
              Whether developing a narrative feature, documentary series, or virtual production, our team operates seamlessly across Sydney, Kathmandu, and global locations.
            </p>
            <div className="project-study__cta-actions">
              <Link to="/contact" className="btn-gold-primary">
                <span>DISCUSS YOUR PROJECT</span>
                <span>→</span>
              </Link>
              <Link to="/portfolio" className="btn-cinema-outline">
                <span>BROWSE MORE WORKS</span>
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* Preview Reel Modal Drawer */}
      {showTrailer && (
        <div className="project-study-modal-overlay" onClick={() => setShowTrailer(false)}>
          <div className="project-study-modal-content cinematic-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-study-modal-close"
              onClick={() => setShowTrailer(false)}
              aria-label="Close Preview"
            >
              <Icons.Close />
            </button>

            <div className="modal-trailer-view">
              <div className="modal-trailer__player">
                <img src={project.image} alt={project.title} className="modal-trailer__poster" loading="lazy" decoding="async" />
                <div className="modal-trailer__backdrop">
                  <div className="play-pulse-circle">
                    <Icons.Play />
                  </div>
                  <span className="trailer-notice">CINEMATIC PREVIEW STREAM</span>
                  <span className="trailer-title">{project.title}</span>
                </div>
                <div className="modal-trailer__timeline-bar">
                  <span className="stream-time">00:00</span>
                  <div className="stream-track"><div className="stream-progress" /></div>
                  <span className="stream-time">02:30</span>
                </div>
              </div>
              <div className="modal-trailer__info">
                <div className="meta-badge">{project.category}</div>
                <h3 className="modal-trailer__h3">{project.title}</h3>
                <p>{project.impact || project.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
