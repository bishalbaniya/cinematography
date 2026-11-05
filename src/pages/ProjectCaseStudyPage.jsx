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

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toParagraphHtml(value) {
  const text = Array.isArray(value) ? value.join('\n\n') : (value || '');
  return text
    .split(/\r\n\s*\r\n|\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');
}

/**
 * Local (offline) fallback: build the same section shape the REST API returns
 * for projects that have not been migrated to managed sections yet.
 */
function buildLegacySections(project) {
  const sections = [];

  const descriptionHtml = toParagraphHtml(project.description);
  if (descriptionHtml) {
    sections.push({
      id: 'overview',
      type: 'text',
      heading: 'PROJECT OVERVIEW',
      eyebrow: 'NARRATIVE SYNOPSIS & VISION',
      placement: 'main',
      enabled: true,
      order: sections.length + 1,
      content: { html: descriptionHtml },
    });
  }

  if (Array.isArray(project.highlights) && project.highlights.length > 0) {
    sections.push({
      id: 'technical',
      type: 'bullets',
      heading: 'TECHNICAL & FIELD EXECUTION',
      eyebrow: 'ON-SET DISCIPLINE',
      placement: 'main',
      enabled: true,
      order: sections.length + 1,
      content: { items: project.highlights },
    });
  }

  if (Array.isArray(project.btsGallery) && project.btsGallery.length > 0) {
    sections.push({
      id: 'gallery',
      type: 'gallery',
      heading: 'BEHIND THE SCENES STILLS',
      eyebrow: 'FIELD DOCUMENTATION',
      placement: 'main',
      enabled: true,
      order: sections.length + 1,
      content: {
        images: project.btsGallery.map((image) => ({
          src: image.src,
          alt: image.alt || image.caption || '',
          caption: image.caption || '',
        })),
      },
    });
  }

  if (project.impact) {
    sections.push({
      id: 'impact',
      type: 'text',
      heading: 'INDUSTRY ACCLAIM',
      eyebrow: '',
      placement: 'sidebar',
      enabled: true,
      order: sections.length + 1,
      content: { html: toParagraphHtml(project.impact) },
    });
  }

  if (Array.isArray(project.tools) && project.tools.length > 0) {
    sections.push({
      id: 'standards',
      type: 'equipment',
      heading: 'PRODUCTION STANDARDS',
      eyebrow: '',
      placement: 'sidebar',
      enabled: true,
      order: sections.length + 1,
      content: { items: project.tools },
    });
  }

  return sections;
}

function sectionIsEmpty(section) {
  const content = section.content || {};
  switch (section.type) {
    case 'text':
      return !content.html || !content.html.replace(/<[^>]*>/g, '').trim();
    case 'gallery':
      return !Array.isArray(content.images) || content.images.length === 0;
    case 'video':
      return !content.url;
    case 'stats':
      return !Array.isArray(content.items) || content.items.length === 0;
    case 'bullets':
    case 'equipment':
      return !Array.isArray(content.items) || content.items.length === 0;
    default:
      return true;
  }
}

function SectionHeader({ section }) {
  if (!section.heading && !section.eyebrow) return null;
  return (
    <div className="project-study__section-header">
      {section.eyebrow && <span className="section-eyebrow">{section.eyebrow}</span>}
      {section.heading && <h2 className="project-study__section-title">{section.heading}</h2>}
    </div>
  );
}

function GalleryGrid({ images, title, onOpen, compact = false }) {
  return (
    <div className={`project-study__bts-grid${compact ? ' project-study__bts-grid--compact' : ''}`}>
      {images.map((item, index) => (
        <figure
          key={`${item.src}-${index}`}
          className="bts-card"
          onClick={() => onOpen(images, index)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen(images, index);
            }
          }}
          aria-label={`View photo ${index + 1} of ${images.length}: ${item.caption || title}`}
        >
          <div className="bts-card__img-wrap">
            <ProjectImage
              src={item.src}
              alt={item.alt || item.caption || `${title} production still`}
              loading="lazy"
              decoding="async"
              className="bts-card__img"
            />
            <div className="bts-card__overlay">
              <span className="bts-card__zoom-hint">Enlarge ↗</span>
            </div>
          </div>
          {item.caption && (
            <figcaption className="bts-card__caption">{item.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

function VideoBlock({ section, onPlay, compact = false }) {
  const source = parseRawVideoUrl(section.content?.url);
  if (!source) return null;
  const description = section.content?.description;

  return (
    <div className={`project-study__video${compact ? ' project-study__video--compact' : ''}`}>
      <button
        type="button"
        className="project-study__video-frame"
        onClick={() => onPlay({ ...source, title: section.heading })}
        aria-label={`Play ${section.heading || 'video'}`}
      >
        {section.content?.thumbnail ? (
          <ProjectImage
            src={section.content.thumbnail}
            alt={section.heading || 'Video thumbnail'}
            className="project-study__video-poster"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <span className="project-study__video-play"><Icons.Play /></span>
      </button>
      {description && (
        <div
          className="project-study__video-desc"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
    </div>
  );
}

function SectionContent({ section, onOpenGallery, onPlayVideo, compact = false }) {
  const content = section.content || {};
  const items = Array.isArray(content.items) ? content.items : [];

  switch (section.type) {
    case 'text':
      return (
        <div
          className={compact ? 'sidebar-impact__text' : 'project-study__narrative'}
          dangerouslySetInnerHTML={{ __html: content.html }}
        />
      );
    case 'bullets':
      return (
        <div className="project-study__highlights">
          {items.map((item, index) => (
            <div key={`${item}-${index}`} className="highlight-row">
              <span className="highlight-spark">✦</span>
              <span className="highlight-text">{item}</span>
            </div>
          ))}
        </div>
      );
    case 'equipment':
      return (
        <div className="sidebar-tools__pills">
          {items.map((item, index) => (
            <span key={`${item}-${index}`} className="sidebar-tool-pill">{item}</span>
          ))}
        </div>
      );
    case 'stats':
      return (
        <div className={`project-stats${compact ? ' project-stats--compact' : ''}`}>
          {items.map((item, index) => (
            <div key={`${item.label}-${index}`} className="project-stat">
              {item.value && <span className="project-stat__value">{item.value}</span>}
              {item.label && <span className="project-stat__label">{item.label}</span>}
            </div>
          ))}
        </div>
      );
    case 'gallery':
      return (
        <GalleryGrid
          images={content.images || []}
          title={section.heading || 'Production still'}
          onOpen={onOpenGallery}
          compact={compact}
        />
      );
    case 'video':
      return <VideoBlock section={section} onPlay={onPlayVideo} compact={compact} />;
    default:
      return null;
  }
}

function MainSection({ section, onOpenGallery, onPlayVideo }) {
  return (
    <section className="project-study__section" aria-label={section.heading || section.eyebrow || 'Project section'}>
      <SectionHeader section={section} />
      <SectionContent
        section={section}
        onOpenGallery={onOpenGallery}
        onPlayVideo={onPlayVideo}
      />
    </section>
  );
}

function SidebarSection({ section, onOpenGallery, onPlayVideo }) {
  const title = section.heading || section.eyebrow;
  return (
    <div className={`sidebar-card${section.type === 'text' ? ' sidebar-card--impact' : ''}`}>
      {title && (
        <div className="sidebar-card__header">
          {section.type === 'text' && (
            <span className="sidebar-icon"><Icons.Trophy /></span>
          )}
          <span className="sidebar-card__title">{title}</span>
        </div>
      )}
      <SectionContent
        section={section}
        onOpenGallery={onOpenGallery}
        onPlayVideo={onPlayVideo}
        compact
      />
    </div>
  );
}

export default function ProjectCaseStudyPage() {
  const { id } = useParams();
  const { siteData } = useSiteData();
  const [activeVideo, setActiveVideo] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const projects = siteData.projects || [];
  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];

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

  const openGallery = (images, index) => setLightbox({ images, index });

  const moveLightbox = (delta) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length === 0) return null;
      const next = (prev.index + delta + prev.images.length) % prev.images.length;
      return { images: prev.images, index: next };
    });
  };

  useEffect(() => {
    if (lightbox || activeVideo) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [lightbox, activeVideo]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setActiveVideo(null);
      } else if (e.key === 'ArrowLeft') {
        moveLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        moveLightbox(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (project) {
      document.title = project.seoTitle || `${project.title} — Case Study — Gyan CineArt`;
      if (project.seoDescription) {
        let meta = document.querySelector('meta[name="description"]');
        const created = !meta;
        const previous = meta ? meta.content : null;
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = 'description';
          document.head.appendChild(meta);
        }
        meta.content = project.seoDescription;
        return () => {
          if (created) meta.remove();
          else if (previous !== null) meta.content = previous;
        };
      }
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

  const sections = (Array.isArray(project.sections) ? project.sections : buildLegacySections(project))
    .filter((section) => section && section.enabled !== false && !sectionIsEmpty(section))
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const mainSections = sections.filter((section) => section.placement !== 'sidebar');
  const sidebarSections = sections.filter((section) => section.placement === 'sidebar');

  const specItems = [
    { label: 'DIRECTOR', value: project.director },
    { label: 'PRODUCER / STUDIO', value: project.producer },
    { label: 'LOCATION / REGION', value: project.location },
    { label: 'CAMERA & OPTICS', value: project.cameraOptics },
    { label: 'PRODUCTION DATE', value: project.productionDate },
    { label: 'CLIENT / BRAND', value: project.clientBrand },
  ].filter((item) => item.value);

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
            {project.status && <span className="project-study__pill">{project.status}</span>}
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
                onClick={() => setActiveVideo({ ...videoSource, title: project.title })}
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
        {specItems.length > 0 && (
          <div className="project-study__specs-ribbon" aria-label="Production Specifications">
            {specItems.map((item) => (
              <div key={item.label} className="spec-ribbon__item">
                <span className="spec-ribbon__lbl">{item.label}</span>
                <span className="spec-ribbon__val">{item.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* 4. Editorial Content Grid (Main Story + Sidebar) */}
        <div className="project-study__layout-grid">
          {/* Main Column */}
          <div className="project-study__main-col">
            {mainSections.map((section, index) => (
              <MainSection
                key={`${section.id}-${index}`}
                section={section}
                onOpenGallery={openGallery}
                onPlayVideo={setActiveVideo}
              />
            ))}
          </div>

          {/* Sidebar Column */}
          <aside className="project-study__sidebar">
            {sidebarSections.map((section, index) => (
              <SidebarSection
                key={`${section.id}-${index}`}
                section={section}
                onOpenGallery={openGallery}
                onPlayVideo={setActiveVideo}
              />
            ))}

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
      {lightbox && lightbox.images.length > 0 && (
        <div
          className="bts-lightbox-overlay"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Project photograph preview"
        >
          <div className="bts-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bts-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close photo preview"
            >
              <Icons.Close />
            </button>

            {lightbox.images.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--prev"
                onClick={(e) => { e.stopPropagation(); moveLightbox(-1); }}
                aria-label="Previous image"
              >
                <Icons.ChevronLeft />
              </button>
            )}

            <div className="bts-lightbox-img-wrap">
              <ProjectImage
                src={lightbox.images[lightbox.index].src}
                alt={lightbox.images[lightbox.index].alt || lightbox.images[lightbox.index].caption || project.title}
                className="bts-lightbox-img"
              />
            </div>

            {lightbox.images.length > 1 && (
              <button
                type="button"
                className="bts-lightbox-nav bts-lightbox-nav--next"
                onClick={(e) => { e.stopPropagation(); moveLightbox(1); }}
                aria-label="Next image"
              >
                <Icons.ChevronRight />
              </button>
            )}

            <div className="bts-lightbox-caption-bar">
              <span className="bts-lightbox-counter">
                {lightbox.index + 1} / {lightbox.images.length}
              </span>
              <p className="bts-lightbox-caption-text">
                {lightbox.images[lightbox.index].caption || `${project.title} Production Still`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal — Plays ANY YouTube, Vimeo, or Direct Video link */}
      {activeVideo && (
        <div
          className="trailer-modal-overlay"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic video preview"
        >
          <div className="trailer-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="trailer-modal-header">
              <span className="trailer-modal-badge">
                {activeVideo.title || project.category || 'CINEMATIC PREVIEW'}
              </span>

              <div className="trailer-header-actions">
                {activeVideo.directUrl && (
                  <a
                    href={activeVideo.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="trailer-external-link"
                    title={`Watch directly on ${activeVideo.platformName || 'external platform'}`}
                  >
                    <span>Watch on {activeVideo.platformName || 'YouTube'}</span>
                    <span className="external-arrow">↗</span>
                  </a>
                )}
                <button
                  type="button"
                  className="trailer-modal-close"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                >
                  <Icons.Close />
                </button>
              </div>
            </div>

            <div className="trailer-player-wrap">
              {activeVideo.type === 'video' ? (
                <video
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  className="trailer-direct-video"
                >
                  <source src={activeVideo.src} type={activeVideo.mimeType || 'video/mp4'} />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  src={activeVideo.src}
                  title={`${activeVideo.title || project.title} — Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="trailer-player-iframe"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
