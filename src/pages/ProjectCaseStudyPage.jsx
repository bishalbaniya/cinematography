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
  ChevronLeft: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  ),
  ChevronRight: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
};

export default function ProjectCaseStudyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showTrailer, setShowTrailer] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null); // Index for BTS lightbox with swipe/keys

  const handleClose = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/portfolio');
    }
  };

  const project = siteData.projects?.find((p) => p.id === id);
  const btsList = project?.btsGallery || [];

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : btsList.length - 1));
  };

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev < btsList.length - 1 ? prev + 1 : 0));
  };

  // Lock body scroll cleanly when lightbox is open
  useEffect(() => {
    if (activePhotoIndex !== null || showTrailer) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [activePhotoIndex, showTrailer]);

  // Handle ESC, Left Arrow, and Right Arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
        setShowTrailer(false);
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => {
          if (prev === null || btsList.length === 0) return null;
          return prev > 0 ? prev - 1 : btsList.length - 1;
        });
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => {
          if (prev === null || btsList.length === 0) return null;
          return prev < btsList.length - 1 ? prev + 1 : 0;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [btsList.length]);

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
      {/* Main Full-Page Case Study Content (matching PersonProfilePage layout) */}
      <div className="container project-study__container">

        {/* 1. Header Hero Area */}
        <div className="project-study__hero">
          <div className="project-study__hero-info">
            <div className="project-study__eyebrow">
              <span className="project-study__eyebrow-pill">{project.category}</span>
              {project.year && (
                <span className="project-study__eyebrow-item">{project.year}</span>
              )}
              {project.runtime && (
                <span className="project-study__eyebrow-item">{project.runtime}</span>
              )}
              {project.location && (
                <span className="project-study__eyebrow-item">{project.location}</span>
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

        {/* Narrative Core Section (Beneath hero & poster for deep reading) */}
        {project.description && (
          <section className="project-study__card cinematic-card project-study__synopsis-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Film />
              </div>
              <div>
                <span className="project-study__section-eyebrow">NARRATIVE SYNOPSIS</span>
                <h2 className="project-study__card-title">PROJECT OVERVIEW &amp; STORY</h2>
              </div>
            </div>

            <div className="project-study__narrative-content">
              {(Array.isArray(project.description) ? project.description : [project.description]).map((paragraph, pIdx) => (
                <p key={pIdx} className="project-study__narrative-p">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        )}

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
        {btsList.length > 0 && (
          <section className="project-study__card cinematic-card project-study__bts-card">
            <div className="project-study__card-header">
              <div className="project-study__icon-badge">
                <Icons.Camera />
              </div>
              <div>
                <span className="project-study__section-eyebrow">PRODUCTION STILLS</span>
                <h2 className="project-study__card-title">BEHIND THE SCENES PHOTOGRAPHY</h2>
              </div>
            </div>

            <div className="project-study__bts-gallery">
              {btsList.map((item, btsIdx) => (
                <figure
                  key={btsIdx}
                  className="project-study__bts-photo-card"
                  onClick={() => setActivePhotoIndex(btsIdx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePhotoIndex(btsIdx);
                    }
                  }}
                  aria-label={`View photo ${btsIdx + 1} of ${btsList.length}: ${item.caption || project.title}`}
                >
                  <div className="project-study__bts-photo-wrap">
                    <img
                      src={item.src}
                      alt={item.caption || project.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="project-study__bts-photo-overlay">
                      <span className="bts-zoom-badge">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="15 3 21 3 21 9"/>
                          <polyline points="9 21 3 21 3 15"/>
                          <line x1="21" y1="3" x2="14" y2="10"/>
                          <line x1="3" y1="21" x2="10" y2="14"/>
                        </svg>
                        <span>VIEW FULL</span>
                      </span>
                    </div>
                  </div>
                </figure>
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
              <button
                type="button"
                className="btn-gold-primary"
                onClick={handleClose}
              >
                <span>← RETURN TO PORTFOLIO</span>
              </button>
              <Link to="/contact" className="btn-cinema-outline">
                <span>DISCUSS YOUR PROJECT →</span>
              </Link>
            </div>
          </div>
        </section>

      </div>

      {/* High-Resolution BTS Photo Lightbox Modal with Swipe & Keyboard Support */}
      {activePhotoIndex !== null && btsList[activePhotoIndex] && (
        <div
          className="bts-lightbox-overlay"
          onClick={() => setActivePhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={btsList[activePhotoIndex].caption || 'Production Still'}
        >
          <div
            className="bts-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="bts-lightbox-close"
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close photo view (Esc)"
            >
              <Icons.Close />
            </button>

            {/* Left navigation arrow button */}
            {btsList.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--prev"
                onClick={handlePrevPhoto}
                aria-label="Previous photo (Left arrow)"
              >
                <Icons.ChevronLeft />
              </button>
            )}

            {/* Right navigation arrow button */}
            {btsList.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--next"
                onClick={handleNextPhoto}
                aria-label="Next photo (Right arrow)"
              >
                <Icons.ChevronRight />
              </button>
            )}

            <div className="bts-lightbox-img-wrap">
              <img
                src={btsList[activePhotoIndex].src}
                alt={btsList[activePhotoIndex].caption || project.title}
                className="bts-lightbox-img"
              />
            </div>
          </div>
        </div>
      )}

      {/* Preview Reel Modal Drawer — Real YouTube Player when available */}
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
              {project.trailerYoutubeUrl ? (
                <div className="modal-trailer__player modal-trailer__player--youtube">
                  <iframe
                    src={project.trailerYoutubeUrl}
                    title={`${project.title} — Official Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="modal-trailer__iframe"
                  />
                </div>
              ) : (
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
                    <span className="stream-time">{project.runtime || '02:30'}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
