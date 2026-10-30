import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './PortfolioPage.css';

// SVG Icons for Portfolio UI
const Icons = {
  Clapper: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4Z"/>
      <path d="m4 11 2.3-4.6A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.8 1.1L20 11H4Z"/>
      <path d="m6.5 5 3 6"/><path d="m11.5 5 3 6"/><path d="m16.5 5 2.5 5"/>
    </svg>
  ),
  Camera: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  ),
  Pin: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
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
  Play: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),
  Close: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  Spark: () => (
    <span className="accent-spark" aria-hidden="true">✦</span>
  ),
  Grid: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  List: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/>
      <line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  ),
};

const filterCategories = [
  { id: 'all', label: 'All Works' },
  { id: 'Feature Film', label: 'Feature Films' },
  { id: 'Documentary', label: 'Documentaries' },
  { id: 'Virtual Production', label: 'Virtual Production' },
  { id: 'Commercials', label: 'Commercials' },
];

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Portfolio & Selected Works — Gyan CineArt';
  }, []);

  const projects = siteData.projects || [];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.tag === activeFilter);

  const openModal = (project, type) => {
    setSelectedProject(project);
    setModalType(type);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    setModalType(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <main className="portfolio-page">
      {/* 1. Hero Section */}
      <section className="portfolio-hero" aria-label="Portfolio Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`portfolio-hero__content ${heroVisible ? 'portfolio-hero__content--visible' : ''}`}
          >
            <h1 className="cinema-heading portfolio-hero__title">
              SELECTED WORKS<span className="accent-dot">.</span>
            </h1>

            <p className="portfolio-hero__lead">
              A body of directorial, cinematography, and virtual production work spanning award-winning feature films, groundbreaking medical documentaries, and Unreal Engine commercial media across Australia, Nepal, and international markets.
            </p>

            {/* Quick Metrics Bar */}
            <div className="portfolio-hero__metrics-strip">
              <div className="portfolio-metric-item">
                <span className="metric-val">4+</span>
                <span className="metric-lbl">National Film Awards</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">10+</span>
                <span className="metric-lbl">Years Directing Practice</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">ICVFX</span>
                <span className="metric-lbl">Unreal Engine 5 Stages</span>
              </div>
              <div className="metric-divider" />
              <div className="portfolio-metric-item">
                <span className="metric-val">4K/8K</span>
                <span className="metric-lbl">RED &amp; ARRI Workflows</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar + View Toggle */}
      <section className="portfolio-filter-section" aria-label="Project Categories">
        <div className="container">
          <div className="portfolio-filter-row">
            <div className="portfolio-filter-bar">
              {filterCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-btn ${activeFilter === cat.id ? 'filter-btn--active' : ''}`}
                  onClick={() => setActiveFilter(cat.id)}
                >
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span className="portfolio-results-count">{filteredProjects.length} projects</span>
              <div className="portfolio-view-toggle">
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'list' ? 'view-toggle-btn--active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  title="List view"
                >
                  <Icons.List />
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'view-toggle-btn--active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  title="Grid view"
                >
                  <Icons.Grid />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Projects Showcase */}
      <section className="portfolio-showcase-section section" aria-label="Selected Projects">
        <div className="container">
          {viewMode === 'grid' ? (
            /* Grid Layout */
            <div className="portfolio-showcase-grid portfolio-showcase-grid--grid">
              {filteredProjects.length === 0 && (
                <p className="portfolio-empty">No projects in this category.</p>
              )}
              {filteredProjects.map((project) => {
                const handleOpenGridProject = () => {
                  sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                  navigate(`/portfolio/${project.id}`);
                };

                return (
                  <article
                    key={project.id}
                    className="portfolio-grid-card"
                    onClick={handleOpenGridProject}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenGridProject();
                      }
                    }}
                    aria-label={`View case study: ${project.title}`}
                  >
                    <div className="portfolio-grid-card__visual">
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="portfolio-grid-card__image"
                        style={{ objectPosition: project.imagePosition || 'center' }}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="portfolio-grid-card__overlay" />
                      <span className="portfolio-grid-card__tag">{project.tag}</span>
                    </div>
                    <div className="portfolio-grid-card__body">
                      <span className="portfolio-grid-card__meta">{project.year} · {project.category}</span>
                      <h2 className="portfolio-grid-card__title">{project.title}</h2>
                      <p className="portfolio-grid-card__role">{project.role}</p>
                      <span className="portfolio-grid-card__cta">View Case Study →</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* List Layout */
            <div className="portfolio-showcase-grid">
              {filteredProjects.length === 0 && (
                <p className="portfolio-empty">No projects in this category.</p>
              )}
              {filteredProjects.map((project, idx) => {
                const handleOpenProject = () => {
                  sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                  navigate(`/portfolio/${project.id}`);
                };

                return (
                  <article
                    key={project.id}
                    className={`portfolio-card cinematic-card ${idx % 2 === 1 ? 'portfolio-card--reverse' : ''}`}
                    onClick={handleOpenProject}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenProject();
                      }
                    }}
                    aria-label={`View full case study of ${project.title}`}
                  >
                    {/* Visual Media Column */}
                    <div className="portfolio-card__visual">
                      <div className="portfolio-card__image-wrap">
                        <img
                          src={project.image}
                          alt={project.alt}
                          className="portfolio-card__image"
                          style={{ objectPosition: project.imagePosition || 'center' }}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="portfolio-card__overlay" />
                        <span className="portfolio-card__role-badge">{project.tag}</span>
                      </div>
                    </div>

                    {/* Details Column */}
                    <div className="portfolio-card__body">
                      <div className="portfolio-card__meta-top">
                        <span className="portfolio-card__category">{project.category}</span>
                        <div className="portfolio-card__pills">
                          {project.year && <span className="meta-pill">{project.year}</span>}
                          {project.runtime && <span className="meta-pill">{project.runtime}</span>}
                        </div>
                      </div>

                      <h2 className="portfolio-card__title">{project.title}</h2>

                      <div className="portfolio-card__quick-specs">
                        {project.director && (
                          <span className="quick-spec-item">
                            <strong>Director:</strong> {project.director}
                          </span>
                        )}
                        {project.location && (
                          <span className="quick-spec-item">
                            <strong>Location:</strong> {project.location}
                          </span>
                        )}
                        {project.cameraOptics && (
                          <span className="quick-spec-item">
                            <strong>Optics:</strong> {project.cameraOptics}
                          </span>
                        )}
                      </div>

                      <p className="portfolio-card__description">{project.description}</p>

                      {project.impact && (
                        <p className="portfolio-card__impact">{project.impact}</p>
                      )}

                      <div className="portfolio-card__actions" onClick={(e) => e.stopPropagation()}>
                        <Link
                          to={`/portfolio/${project.id}`}
                          className="btn-gold-primary btn-compact"
                          onClick={() => {
                            sessionStorage.setItem('portfolio_scroll_pos', String(window.scrollY));
                          }}
                        >
                          <span>VIEW CASE STUDY</span>
                          <span>→</span>
                        </Link>
                        <button
                          type="button"
                          className="btn-cinema-outline btn-compact"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(project, 'trailer');
                          }}
                        >
                          <span className="btn-icon"><Icons.Play /></span>
                          <span>PREVIEW REEL</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Collaboration Call to Action */}
      <section className="portfolio-cta-section section" aria-label="Collaboration Call to Action">
        <div className="container">
          <div className="portfolio-cta-card cinematic-card">
            <div className="portfolio-cta-content">
              <h2 className="cinema-heading portfolio-cta-title">
                HAVE A STORY TO BRING TO LIFE<span className="accent-dot">?</span>
              </h2>
              <p className="portfolio-cta-desc">
                Whether developing an original narrative feature, producing a high-stakes documentary, or mounting an Unreal Engine virtual production, our team operates seamlessly between Sydney and Kathmandu.
              </p>
              <div className="portfolio-cta-actions">
                <Link to="/contact" className="btn-gold-primary">
                  <span>DISCUSS YOUR PROJECT</span>
                  <span>→</span>
                </Link>
                <Link to="/services" className="btn-cinema-outline">
                  <span>EXPLORE SERVICES</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive Modal Drawer for Case Study & Trailer */}
      {selectedProject && (
        <div className="portfolio-modal-overlay" onClick={closeModal}>
          <div
            className={`portfolio-modal-content cinematic-card ${modalType === 'trailer' ? 'portfolio-modal-content--trailer' : 'portfolio-modal-content--casestudy'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="portfolio-modal-close" onClick={closeModal} aria-label="Close modal">
              <Icons.Close />
            </button>

            {modalType === 'trailer' ? (
              <div className="modal-trailer-view">
                <div className="modal-trailer__player">
                  <img src={selectedProject.image} alt={selectedProject.title} className="modal-trailer__poster" loading="lazy" decoding="async" />
                  <div className="modal-trailer__backdrop">
                    <div className="play-pulse-circle">
                      <Icons.Play />
                    </div>
                    <span className="trailer-notice">CINEMATIC PREVIEW STREAM</span>
                    <span className="trailer-title">{selectedProject.title}</span>
                  </div>
                  <div className="modal-trailer__timeline-bar">
                    <span className="stream-time">00:00</span>
                    <div className="stream-track"><div className="stream-progress" /></div>
                    <span className="stream-time">02:30</span>
                  </div>
                </div>
                <div className="modal-trailer__info">
                  <div className="meta-badge">{selectedProject.category}</div>
                  <h3 className="modal-trailer__h3">{selectedProject.title}</h3>
                  <p>{selectedProject.impact || selectedProject.description}</p>
                </div>
              </div>
            ) : (
              <div className="modal-case-study-view">
                {/* Header */}
                <div className="modal-header">
                  <div className="modal-header__top">
                    <span className="modal-badge">{selectedProject.category}</span>
                    {selectedProject.year && <span className="modal-year-pill">{selectedProject.year}</span>}
                  </div>
                  <h2 className="cinema-heading modal-title">{selectedProject.title}</h2>
                  <div className="modal-role-pill">{selectedProject.role}</div>
                </div>

                {/* Hero Banner (Compact & Crisp) */}
                <div className="modal-hero-image">
                  <img src={selectedProject.image} alt={selectedProject.title} loading="lazy" decoding="async" />
                  <div className="modal-hero-gradient" />
                </div>

                {/* Specs Metadata Bar */}
                <div className="modal-meta-grid">
                  <div className="modal-meta-item">
                    <span className="meta-label">DIRECTOR</span>
                    <span className="meta-val">{selectedProject.director || 'Gyan Thapa'}</span>
                  </div>
                  <div className="modal-meta-item">
                    <span className="meta-label">LOCATION</span>
                    <span className="meta-val">{selectedProject.location || 'Australia / Nepal'}</span>
                  </div>
                  <div className="modal-meta-item">
                    <span className="meta-label">CAMERA &amp; OPTICS</span>
                    <span className="meta-val">{selectedProject.cameraOptics || 'RED / ARRI Certified'}</span>
                  </div>
                  <div className="modal-meta-item">
                    <span className="meta-label">RUNTIME &amp; FORMAT</span>
                    <span className="meta-val">{selectedProject.runtime || 'Feature Length'}</span>
                  </div>
                </div>

                {/* Narrative Core Section */}
                <div className="modal-body-section">
                  <h3 className="modal-section-title">
                    <span className="accent-bar" />
                    <span>NARRATIVE CORE &amp; VISION</span>
                  </h3>
                  <p className="modal-lead-text">{selectedProject.description}</p>
                </div>

                {/* Directorial Execution */}
                {selectedProject.highlights && (
                  <div className="modal-body-section">
                    <h3 className="modal-section-title">
                      <span className="accent-bar" />
                      <span>DIRECTORIAL &amp; TECHNICAL EXECUTION</span>
                    </h3>
                    <ul className="modal-highlights-list">
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i}>
                          <Icons.Spark />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Critical Acclaim & Industry Impact */}
                {selectedProject.impact && (
                  <div className="modal-body-section modal-awards-box">
                    <div className="awards-header">
                      <Icons.Trophy />
                      <h4>Critical Acclaim &amp; Industry Impact</h4>
                    </div>
                    <p>{selectedProject.impact}</p>
                  </div>
                )}

                {/* DEDICATED BEHIND THE SCENES ON-SET PHOTOS SECTION */}
                {selectedProject.btsGallery && selectedProject.btsGallery.length > 0 && (
                  <div className="modal-body-section modal-bts-section">
                    <h3 className="modal-section-title">
                      <span className="accent-bar" />
                      <span className="icon-wrap"><Icons.Camera /></span>
                      <span>BEHIND THE SCENES &amp; FIELD PHOTOGRAPHY</span>
                    </h3>
                    <p className="modal-bts-desc">
                      Exclusive on-set production stills capturing field camera rigs, directorial coaching, and technical execution.
                    </p>
                    <div className="modal-bts-gallery">
                      {selectedProject.btsGallery.map((item, btsIdx) => (
                        <div key={btsIdx} className="modal-bts-card">
                          <div className="modal-bts-img-wrap">
                            <img src={item.src} alt={item.caption || selectedProject.title} loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Tools */}
                {selectedProject.tools && (
                  <div className="modal-body-section">
                    <h3 className="modal-section-title">
                      <span className="accent-bar" />
                      <span>TECHNICAL WORKFLOW &amp; TOOLS</span>
                    </h3>
                    <div className="modal-tools-grid">
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className="portfolio-tool-pill">{tool}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="modal-actions">
                  <Link to="/contact" className="btn-gold-primary" onClick={closeModal}>
                    <span>DISCUSS SIMILAR PRODUCTIONS</span>
                    <span>→</span>
                  </Link>
                  <button type="button" className="btn-cinema-outline" onClick={closeModal}>
                    <span>CLOSE FULL VIEW</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
