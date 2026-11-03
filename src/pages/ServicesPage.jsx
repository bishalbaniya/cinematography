import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/useSiteData';
import { useInView } from '../hooks/useAnimations';
import './ServicesPage.css';

const servicesData = [
  {
    number: '01',
    category: 'Development & Directing',
    title: 'Film Directing & Story Dramaturgy',
    tagline: 'Character-Driven Narratives · Performance Authenticity · Screenplay Treatments',
    summary: 'Directorial practice centered on character motivation, unspoken subtext, and emotionally complex human relationships rather than surface dialogue.',
    capabilities: [
      'Actor-Centric Rehearsals & Natural Performance',
      'Original Screenplay Development & Beat Outlines',
      'Script Doctoring & Dramaturgical Pacing Diagnostics',
      'Cross-Cultural & Diaspora Storytelling',
    ],
    tools: ['Final Draft', 'Directorial Treatments', 'Scene Breakdowns', 'Rehearsal Frameworks'],
    deliveryScope: 'Narrative Features & Episodic Drama',
  },
  {
    number: '02',
    category: 'Cinematography & Optics',
    title: 'Cinematography & Camera Systems',
    tagline: 'RED Authorized Partner Workflows · ARRI Systems · High-Altitude Terrains',
    summary: 'Approaching visual composition and naturalistic lighting as dramatic structure—delivering cinematic immersion in extreme remote environments and urban locations.',
    capabilities: [
      'RED V-Raptor, Komodo & ARRI Alexa Mini LF Packages',
      'Naturalistic Atmospheric Lighting Design',
      'High-Altitude Himalayan Mountain Expedition Units',
      'Custom Optical Formats: Anamorphic & Large-Format Spherical',
    ],
    tools: ['RED 8K RAW', 'ARRI LF Workflows', 'Cooke / Zeiss Optics', 'High-Altitude Logistics'],
    deliveryScope: 'Theatrical Features & Documentary',
  },
  {
    number: '03',
    category: 'Virtual Production',
    title: 'Virtual Production & ICVFX',
    tagline: 'Unreal Engine 5 Stages · In-Camera Visual Effects · Live LED Volumes',
    summary: 'Bridging physical cinematography with real-time digital worlds on Sydney and partner LED stages—enabling authentic in-camera lighting, reflections, and limitless locations.',
    capabilities: [
      'Real-Time In-Camera Visual Effects (ICVFX)',
      'Unreal Engine 5 Dynamic Photoreal Environments',
      'Precision Multi-Camera Live Frustum Tracking',
      'Virtual Scouting & Pre-Visualization Pipelines',
    ],
    tools: ['Unreal Engine 5', 'Live Stage Tracking', 'Perforce', 'DMX Lighting Automation'],
    deliveryScope: 'Features, Commercials & High-Concept Shorts',
  },
  {
    number: '04',
    category: 'Commercial & Documentary',
    title: 'Commercial Directing & Branded Media',
    tagline: 'High-Impact Visual Narrative · Luxury & Medical Storytelling',
    summary: 'Applying narrative feature film discipline to commercial brand films, international medical documentaries, and technical innovation campaigns.',
    capabilities: [
      'High-Concept Brand Film Concept & Execution',
      'Medical & Surgical Field Documentaries (Sterile Protocols)',
      'Cinematic Color & Lighting for High-End Commercials',
      'Multi-Format Deliverables for Global Campaign Rollouts',
    ],
    tools: ['Compact Cinema Rigs', 'Encrypted Wireless Video', 'Commercial Treatments'],
    deliveryScope: 'Global Campaigns & Specialized Documentaries',
  },
  {
    number: '05',
    category: 'Post-Production',
    title: 'Post-Production, Color & Sound',
    tagline: 'DaVinci Resolve Color · Dolby Atmos Mastering · Theatrical DCP Deliverables',
    summary: 'Complete finishing pipeline from calibrated editorial assembly to theatre-ready DCP mastering and multi-channel immersive Dolby Atmos audio.',
    capabilities: [
      'Paced Narrative Montage & Structural Editing',
      'Calibrated DaVinci Resolve HDR Color Grading',
      'Dolby Atmos Multi-Dimensional Spatial Sound Design',
      'Theatrical DCI-Compliant DCP Mastering & Festival Deliverables',
    ],
    tools: ['DaVinci Resolve Studio', 'Dolby Atmos', 'DCI DCP Mastering', 'Pro Tools Ultimate'],
    deliveryScope: 'Theatrical DCP, HDR Streaming & Broadcast',
  },
  {
    number: '06',
    category: 'Cross-Border Logistics',
    title: 'International Co-Production & Fixers',
    tagline: 'Sydney ⇄ Kathmandu · Cross-Continental Film Infrastructure',
    summary: 'Turnkey logistical infrastructure bridging Australia and South Asia—securing remote permits, equipment imports, high-altitude support teams, and veteran local crew.',
    capabilities: [
      'Cross-Border Co-Production Structure & Film Tax Incentives',
      'Himalayan Remote Expedition Fixers & Official Permits',
      'Bilingual Production Management (English / Nepali / Hindi)',
      'Certified Mountain Camera Operators & Heavy Equipment Transport',
    ],
    tools: ['Cross-Border Permits', 'Carnet Documentation', 'Satellite Comms', 'High-Altitude Safety'],
    deliveryScope: 'International Features & Global Documentaries',
  },
];

function ServiceCardItem({ service, index }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`sp-card ${visible ? 'sp-card--visible' : ''}`}
      style={{ transitionDelay: visible ? `${0.1 + (index % 2) * 0.18}s` : '0s' }}
    >
      <div className="sp-card__inner">
        {/* Top bar: Number & Category */}
        <div className="sp-card__top">
          <span className="sp-card__number">{service.number}</span>
          <span className="sp-card__category">{service.category}</span>
        </div>

        {/* Title & Tagline */}
        <h2 className="sp-card__title">{service.title}</h2>
        <div className="sp-card__tagline">{service.tagline}</div>

        {/* Summary */}
        <p className="sp-card__summary">{service.summary}</p>

        {/* Visual Capabilities List */}
        <div className="sp-card__capabilities">
          <span className="sp-card__cap-label">CORE CAPABILITIES</span>
          <ul className="sp-card__cap-list">
            {(service.capabilities || []).map((cap, idx) => (
              <li key={idx} className="sp-card__cap-item">
                <span className="cap-spark">✦</span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools & Scope Footer */}
        <div className="sp-card__footer">
          <div className="sp-card__tools">
            <span className="sp-card__tools-lbl">Tools &amp; Standards:</span>
            <div className="sp-card__tools-pills">
              {(service.tools || []).map((t) => (
                <span key={t} className="sp-tool-pill">{t}</span>
              ))}
            </div>
          </div>

          {service.deliveryScope && (
            <div className="sp-card__scope">
              <span className="sp-scope-badge">{service.deliveryScope}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ServicesPage() {
  const { siteData } = useSiteData();
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Services & Production Pipeline — Gyan CineArt';
  }, []);

  const displayServices = (siteData.services && siteData.services.length > 0)
    ? siteData.services.map((s, idx) => ({
        number: s.number || String(idx + 1).padStart(2, '0'),
        category: s.category || s.discipline || 'Production',
        title: s.title || '',
        tagline: s.tagline || servicesData[idx]?.tagline || '',
        summary: s.summary || s.description || '',
        capabilities: (Array.isArray(s.capabilities) && s.capabilities.length > 0) ? s.capabilities : (s.highlights || servicesData[idx]?.capabilities || []),
        tools: (Array.isArray(s.tools) && s.tools.length > 0) ? s.tools : (servicesData[idx]?.tools || []),
        deliveryScope: s.deliveryScope || servicesData[idx]?.deliveryScope || '',
      }))
    : servicesData;

  return (
    <main className="services-page">
      {/* 1. Hero Section */}
      <section className="services-hero" aria-label="Services Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`services-hero__content ${heroVisible ? 'services-hero__content--visible' : ''}`}
          >
            <div className="services-hero__badge">
              <span className="services-hero__badge-dot" />
              <span>FULL-SPECTRUM CINEMA PIPELINE</span>
            </div>

            <h1 className="cinema-heading services-hero__title">
              SERVICES &amp; PIPELINE<span className="accent-dot">.</span>
            </h1>

            <p className="services-hero__lead">
              Gyan CineArt operates between Sydney and Kathmandu, delivering specialized film directing, high-altitude cinematography, Unreal Engine virtual production, and international co-productions.
            </p>

            {/* Quick Metrics Bar */}
            <div className="services-hero__metrics-strip">
              <div className="services-metric-item">
                <span className="services-metric-val">ARRI &amp; RED</span>
                <span className="services-metric-lbl">Certified 8K RAW Workflows</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">UE5 ICVFX</span>
                <span className="services-metric-lbl">Virtual Volume Stages</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">DOLBY ATMOS</span>
                <span className="services-metric-lbl">Theatrical DCP Mastering</span>
              </div>
              <div className="services-metric-divider" />
              <div className="services-metric-item">
                <span className="services-metric-val">SYDNEY ⇄ KTM</span>
                <span className="services-metric-lbl">Cross-Border Infrastructure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Grid */}
      <section className="services-showcase-section" aria-label="Core Services">
        <div className="container">
          <div className="services-cards-grid">
            {displayServices.map((service, idx) => (
              <ServiceCardItem key={service.number || idx} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Collaboration CTA */}
      <section className="services-cta-section section" aria-label="Contact and Collaboration">
        <div className="container">
          <div className="services-cta-card">
            <div className="services-cta-content">
              <span className="services-cta-badge">DIRECTORIAL &amp; PRODUCTION COLLABORATION</span>
              <h2 className="cinema-heading services-cta-title">
                BRING YOUR VISION TO SCREEN<span className="accent-dot">.</span>
              </h2>
              <p className="services-cta-desc">
                Whether developing an original screenplay, mounting a remote feature expedition, or planning an Unreal Engine virtual production, our team is ready to collaborate.
              </p>
              <div className="services-cta-actions">
                <Link to="/contact" className="btn-gold-primary">
                  <span>DISCUSS YOUR PRODUCTION</span>
                  <span>→</span>
                </Link>
                <Link to="/portfolio" className="btn-cinema-outline">
                  <span>VIEW SELECTED WORKS</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
