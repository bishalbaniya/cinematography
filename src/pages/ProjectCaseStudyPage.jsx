import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import ProjectImage from '../components/ProjectImage';
import './ProjectCaseStudyPage.css';

const Icons = {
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
  Trophy: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
      <path d="M4 22h16"/>
      <path d="M10 14.66V17c0 .55-.45 1-1 1H7v2h10v-2h-2c-.55 0-1-.45-1-1v-2.34"/>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
    </svg>
  ),
};

function parseRawVideoUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const url = rawUrl.trim();
  if (!url) return null;

  // Direct video file (mp4, webm, ogg)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return {
      type: 'video',
      src: url,
      directUrl: url,
      mimeType: /\.webm/i.test(url) ? 'video/webm' : 'video/mp4',
      platformName: 'Direct Video',
    };
  }

  // YouTube match: watch?v=ID, youtu.be/ID, embed/ID, shorts/ID, youtube-nocookie.com
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`,
      directUrl: `https://www.youtube.com/watch?v=${videoId}`,
      platformName: 'YouTube',
    };
  }

  // Vimeo match: vimeo.com/ID or player.vimeo.com/video/ID
  const vimeoMatch = url.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    const videoId = vimeoMatch[1];
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0`,
      directUrl: `https://vimeo.com/${videoId}`,
      platformName: 'Vimeo',
    };
  }

  // Fallback for any other valid HTTP/HTTPS URL
  if (/^https?:\/\//i.test(url)) {
    return { type: 'iframe', src: url, directUrl: url, platformName: 'External Video' };
  }

  return null;
}

function getVideoEmbed(project) {
  if (!project) return null;

  // 1. Check structured trailer object from REST API
  if (project.trailer && typeof project.trailer === 'object') {
    const t = project.trailer;
    if (t.sourceType === 'external' && t.embedUrl) {
      return {
        type: 'iframe',
        src: t.embedUrl,
        directUrl: t.directUrl || t.externalUrl || t.url,
        platformName: t.platform || 'YouTube',
      };
    }
    if (t.sourceType === 'uploaded' && (t.uploadedVideoUrl || t.url)) {
      const src = t.uploadedVideoUrl || t.url;
      return {
        type: 'video',
        src,
        directUrl: src,
        mimeType: t.mimeType || 'video/mp4',
        platformName: 'Uploaded Reel',
      };
    }
  }

  // 2. Check string fields
  const candidate = project.trailerYoutubeUrl || project.trailerUrl || project.trailer || project.video;
  if (typeof candidate === 'string') {
    return parseRawVideoUrl(candidate);
  }

  return null;
}

export default function ProjectCaseStudyPage() {
  const { id } = useParams();
  const { siteData } = useSiteData();
  const [showTrailer, setShowTrailer] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const projects = siteData.projects || [];
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];
  const btsList = project?.btsGallery || [];

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  // Universal video player source from any YouTube, Vimeo, or direct link
  const videoSource = project ? getVideoEmbed(project) : null;

  // Immediately scroll to top whenever the project ID changes (Next / Previous clicks)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [id]);

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : btsList.length - 1));
  };

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev < btsList.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    if (activePhotoIndex !== null || showTrailer) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [activePhotoIndex, showTrailer]);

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
      document.title = `${project.title} — Case Study — Gyan CineArt`;
    } else {
      document.title = 'Project Not Found — Gyan CineArt';
    }
  }, [project]);

  if (!project) {
    return (
      <main className="project-study-page">
        <div className="container project-study__not-found">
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

  const paragraphs = Array.isArray(project.description) ? project.description : [project.description];

  return (
    <main className="project-study-page">
      <div className="container project-study__container">
        
        {/* Top Breadcrumb & Navigation */}
        <div className="project-study__nav-bar">
          <Link to="/portfolio" className="project-study__back-link">
            <span>←</span>
            <span>BACK TO ALL WORKS</span>
          </Link>
          <span className="project-study__nav-category">{project.category || 'Feature Film'}</span>
        </div>

        {/* 1. Header Hero Area */}
        <header className="project-study__header">
          <div className="project-study__meta-strip">
            <span className="project-study__pill project-study__pill--tag">{project.tag || project.category}</span>
            {project.year && <span className="project-study__pill">{project.year}</span>}
            {project.runtime && <span className="project-study__pill">{project.runtime}</span>}
            {project.location && <span className="project-study__pill">{project.location}</span>}
          </div>

          <h1 className="cinema-heading project-study__title">
            {project.title}<span className="accent-dot">.</span>
          </h1>

          <p className="project-study__role-lead">
            {project.role}
          </p>

          <div className="project-study__cta-group">
            <Link to="/contact" className="btn-gold-primary">
              <span>INQUIRE ABOUT THIS PRODUCTION</span>
              <span>→</span>
            </Link>
            {videoSource && (
              <button
                type="button"
                className="btn-cinema-outline"
                onClick={() => setShowTrailer(true)}
              >
                <Icons.Play />
                <span>WATCH PREVIEW REEL</span>
              </button>
            )}
          </div>
        </header>

        {/* 2. Expansive Cinematic Media Banner */}
        {project.image && (
          <div className="project-study__media-frame">
            <ProjectImage
              src={project.image}
              alt={project.alt || project.title}
              className="project-study__media-img"
              style={{ objectPosition: project.imagePosition || 'center' }}
              fetchPriority="high"
              decoding="async"
            />
            <div className="project-study__media-overlay" />
            <div className="project-study__media-badge">
              <span>{project.tag || project.category}</span>
            </div>
          </div>
        )}

        {/* 3. Specs Slate Ribbon */}
        <div className="project-study__specs-ribbon" aria-label="Production Specifications">
          {project.director && (
            <div className="spec-ribbon__item">
              <span className="spec-ribbon__lbl">DIRECTOR</span>
              <span className="spec-ribbon__val">{project.director}</span>
            </div>
          )}
          {project.producer && (
            <div className="spec-ribbon__item">
              <span className="spec-ribbon__lbl">PRODUCER / STUDIO</span>
              <span className="spec-ribbon__val">{project.producer}</span>
            </div>
          )}
          {project.location && (
            <div className="spec-ribbon__item">
              <span className="spec-ribbon__lbl">LOCATION / REGION</span>
              <span className="spec-ribbon__val">{project.location}</span>
            </div>
          )}
          {project.cameraOptics && (
            <div className="spec-ribbon__item">
              <span className="spec-ribbon__lbl">CAMERA &amp; OPTICS</span>
              <span className="spec-ribbon__val">{project.cameraOptics}</span>
            </div>
          )}
        </div>

        {/* 4. Editorial Content Grid (Main Story + Sidebar) */}
        <div className="project-study__layout-grid">
          {/* Main Column */}
          <div className="project-study__main-col">
            {/* Narrative Overview */}
            <section className="project-study__section" aria-label="Narrative Overview">
              <div className="project-study__section-header">
                <span className="section-eyebrow">NARRATIVE SYNOPSIS &amp; VISION</span>
                <h2 className="project-study__section-title">PROJECT OVERVIEW</h2>
              </div>
              <div className="project-study__narrative">
                {paragraphs.map((p, idx) => (
                  <p key={idx} className={`narrative-paragraph ${idx === 0 ? 'narrative-lead' : ''}`}>
                    {p}
                  </p>
                ))}
              </div>
            </section>

            {/* Directorial & Technical Execution */}
            {project.highlights && project.highlights.length > 0 && (
              <section className="project-study__section" aria-label="Directorial & Technical Execution">
                <div className="project-study__section-header">
                  <span className="section-eyebrow">ON-SET DISCIPLINE</span>
                  <h2 className="project-study__section-title">TECHNICAL &amp; FIELD EXECUTION</h2>
                </div>
                <div className="project-study__highlights">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="highlight-row">
                      <span className="highlight-spark">✦</span>
                      <span className="highlight-text">{h}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Behind The Scenes Gallery */}
            {btsList.length > 0 && (
              <section className="project-study__section" aria-label="Behind the Scenes Field Photography">
                <div className="project-study__section-header">
                  <span className="section-eyebrow">FIELD DOCUMENTATION</span>
                  <h2 className="project-study__section-title">BEHIND THE SCENES STILLS</h2>
                </div>
                <div className="project-study__bts-grid">
                  {btsList.map((item, btsIdx) => (
                    <figure
                      key={btsIdx}
                      className="bts-card"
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
                      <div className="bts-card__img-wrap">
                        <ProjectImage
                          src={item.src}
                          alt={item.caption || `${project.title} Behind The Scenes`}
                          loading="lazy"
                          decoding="async"
                          className="bts-card__img"
                        />
                        <div className="bts-card__overlay">
                          <span className="bts-card__zoom-hint">Enlarge ↗</span>
                        </div>
                      </div>
                      {item.caption && (
                        <figcaption className="bts-card__caption">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Column */}
          <aside className="project-study__sidebar">
            {/* Critical Acclaim Card */}
            {project.impact && (
              <div className="sidebar-card sidebar-card--impact">
                <div className="sidebar-card__header">
                  <span className="sidebar-icon"><Icons.Trophy /></span>
                  <span className="sidebar-card__title">INDUSTRY ACCLAIM</span>
                </div>
                <p className="sidebar-impact__text">{project.impact}</p>
              </div>
            )}

            {/* Production Tools & Standards */}
            {project.tools && project.tools.length > 0 && (
              <div className="sidebar-card">
                <div className="sidebar-card__header">
                  <span className="sidebar-card__title">PRODUCTION STANDARDS</span>
                </div>
                <div className="sidebar-tools__pills">
                  {project.tools.map((t) => (
                    <span key={t} className="sidebar-tool-pill">{t}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Contact Card */}
            <div className="sidebar-card sidebar-card--inquiry">
              <span className="inquiry-badge">DIRECTORIAL INQUIRY</span>
              <h3 className="inquiry-title">Plan a Similar Production?</h3>
              <p className="inquiry-desc">
                Our Sydney and Kathmandu units offer turnkey solutions for narrative features, international documentaries, and virtual productions.
              </p>
              <Link to="/contact" className="btn-gold-primary inquiry-btn">
                <span>START A CONVERSATION</span>
                <span>→</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* 5. Adjacent Project Navigation */}
        <div className="project-study__footer-nav">
          <Link
            to={`/portfolio/${prevProject.id}`}
            className="adjacent-project adjacent-project--prev"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-label">← PREVIOUS CASE STUDY</span>
            <span className="adjacent-title">{prevProject.title}</span>
          </Link>
          <Link
            to="/portfolio"
            className="adjacent-center-link"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            ALL WORKS
          </Link>
          <Link
            to={`/portfolio/${nextProject.id}`}
            className="adjacent-project adjacent-project--next"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
          >
            <span className="adjacent-label">NEXT CASE STUDY →</span>
            <span className="adjacent-title">{nextProject.title}</span>
          </Link>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhotoIndex !== null && btsList.length > 0 && (
        <div
          className="bts-lightbox-overlay"
          onClick={() => setActivePhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Behind the scenes photograph preview"
        >
          <div className="bts-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bts-lightbox-close"
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close photo preview"
            >
              <Icons.Close />
            </button>

            {btsList.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--prev"
                onClick={handlePrevPhoto}
                aria-label="Previous image"
              >
                <Icons.ChevronLeft />
              </button>
            )}

            <div className="bts-lightbox-img-wrap">
              <ProjectImage
                src={btsList[activePhotoIndex].src}
                alt={btsList[activePhotoIndex].caption || project.title}
                className="bts-lightbox-img"
              />
            </div>

            {btsList.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--next"
                onClick={handleNextPhoto}
                aria-label="Next image"
              >
                <Icons.ChevronRight />
              </button>
            )}

            <div className="bts-lightbox-caption-bar">
              <span className="bts-lightbox-counter">
                {activePhotoIndex + 1} / {btsList.length}
              </span>
              <p className="bts-lightbox-caption-text">
                {btsList[activePhotoIndex].caption || `${project.title} Production Still`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Trailer Modal — Plays ANY YouTube, Vimeo, or Direct Video link */}
      {showTrailer && (
        <div
          className="trailer-modal-overlay"
          onClick={() => setShowTrailer(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic trailer preview"
        >
          <div className="trailer-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="trailer-modal-header">
              <span className="trailer-modal-badge">
                {project.category || 'CINEMATIC PREVIEW'}
              </span>

              <div className="trailer-header-actions">
                {videoSource?.directUrl && (
                  <a
                    href={videoSource.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="trailer-external-link"
                    title={`Watch directly on ${videoSource.platformName || 'external platform'}`}
                  >
                    <span>Watch on {videoSource.platformName || 'YouTube'}</span>
                    <span className="external-arrow">↗</span>
                  </a>
                )}
                <button
                  type="button"
                  className="trailer-modal-close"
                  onClick={() => setShowTrailer(false)}
                  aria-label="Close trailer"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>

            <div className="trailer-player-wrap">
              {videoSource ? (
                videoSource.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    preload="none"
                    className="trailer-direct-video"
                  >
                    <source src={videoSource.src} type={videoSource.mimeType || 'video/mp4'} />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    src={videoSource.src}
                    title={`${project.title} — Official Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="trailer-player-iframe"
                  />
                )
              ) : null}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
