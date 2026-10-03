import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import './ServicesPage.css';

// SVG Cinema Icons for maximum visual pop and zero external dependencies
const Icons = {
  Clapper: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4Z"/>
      <path d="m4 11 2.3-4.6A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.8 1.1L20 11H4Z"/>
      <path d="m6.5 5 3 6"/>
      <path d="m11.5 5 3 6"/>
      <path d="m16.5 5 2.5 5"/>
    </svg>
  ),
  Camera: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
      <circle cx="12" cy="13" r="4"/>
      <circle cx="12" cy="13" r="1.5"/>
    </svg>
  ),
  Virtual: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
      <path d="m7 8 3 3-3 3"/>
      <path d="M13 14h4"/>
    </svg>
  ),
  Commercial: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Palette: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  Globe: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  Drama: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11a9 9 0 0 1 18 0c0 4-3 7-9 7s-9-3-9-7Z"/>
      <path d="M8 10h.01"/>
      <path d="M16 10h.01"/>
      <path d="M9 14c1 1 5 1 6 0"/>
    </svg>
  ),
  Script: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  Doctor: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      <line x1="11" y1="8" x2="11" y2="14"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    </svg>
  ),
  Diaspora: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  FilmRoll: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="3"/>
      <circle cx="7" cy="10" r="1.5"/>
      <circle cx="17" cy="10" r="1.5"/>
      <circle cx="12" cy="18" r="1.5"/>
    </svg>
  ),
  Light: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      <circle cx="12" cy="12" r="5"/>
    </svg>
  ),
  Mountain: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
    </svg>
  ),
  Lens: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <circle cx="12" cy="12" r="4"/>
    </svg>
  ),
  Cpu: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/>
      <line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/>
      <line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/>
      <line x1="20" y1="14" x2="23" y2="14"/>
      <line x1="1" y1="9" x2="4" y2="9"/>
      <line x1="1" y1="14" x2="4" y2="14"/>
    </svg>
  ),
  Layers: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  ),
  Eye: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Cut: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3"/>
      <circle cx="6" cy="18" r="3"/>
      <line x1="20" y1="4" x2="8.12" y2="15.88"/>
      <line x1="14.47" y1="14.48" x2="20" y2="20"/>
      <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>
  ),
  Sound: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  ),
  Package: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  ),
  Pin: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
};

const services = [
  {
    number: '01',
    category: 'DEVELOPMENT & DIRECTING',
    title: 'Film Directing & Story Dramaturgy',
    tagline: 'Character-Driven Narratives • Naturalistic Performance • Screenplay Treatments',
    summary: 'Directorial practice centered on character motivation, unspoken subtext, and emotionally complex human relationships rather than surface dialogue.',
    icon: Icons.Clapper,
    accentGlow: 'rgba(245, 158, 11, 0.35)',
    capabilities: [
      {
        icon: Icons.Drama,
        title: 'Actor-Centric Rehearsals',
        desc: 'Collaborative rehearsal frameworks uncovering organic scene dynamics and emotional truth.',
      },
      {
        icon: Icons.Script,
        title: 'Original Screenwriting',
        desc: 'Story development from concept treatments and beat outlines to shooting screenplays.',
      },
      {
        icon: Icons.Doctor,
        title: 'Script Doctoring & Pacing',
        desc: 'Detailed dramaturgy analysis, dialogue subtext refinement, and narrative pacing diagnostics.',
      },
      {
        icon: Icons.Diaspora,
        title: 'Cross-Cultural Storytelling',
        desc: 'Narrative depth bridging international diaspora themes, family heritage, and generational change.',
      },
    ],
    tools: ['Final Draft', 'Celtx', 'Beat Outlines', 'Directorial Treatments'],
    deliveryScope: 'Narrative Features & Episodic Drama',
  },
  {
    number: '02',
    category: 'CINEMATOGRAPHY & OPTICS',
    title: 'Cinematography & Camera Systems',
    tagline: 'RED Authorized Partner Workflows • ARRI Systems • High-Altitude Terrains',
    summary: 'Approaching visual composition and naturalistic lighting as dramatic structure—delivering cinematic immersion in extreme remote environments and urban locations.',
    icon: Icons.Camera,
    accentGlow: 'rgba(234, 88, 12, 0.35)',
    capabilities: [
      {
        icon: Icons.FilmRoll,
        title: 'RED & ARRI Packages',
        desc: 'Deployment of certified RED V-Raptor, Komodo, and ARRI Alexa Mini LF cinema packages.',
      },
      {
        icon: Icons.Light,
        title: 'Naturalistic Lighting Design',
        desc: 'Atmospheric, restrained lighting tailored to the psychological temperature of each scene.',
      },
      {
        icon: Icons.Mountain,
        title: 'High-Altitude Expeditions',
        desc: 'Battle-tested mountain cinematography workflows engineered for demanding remote terrains.',
      },
      {
        icon: Icons.Lens,
        title: 'Anamorphic & Prime Glass',
        desc: 'Curated optical packages, master primes, and custom focal lengths for intimate framing.',
      },
    ],
    tools: ['RED Authorized Partner', 'ARRI Alexa Mini LF', 'Master Primes', 'Anamorphic Glass'],
    deliveryScope: '4K/8K Theatrical Master Packages',
  },
  {
    number: '03',
    category: 'ADVANCED CINEMA TECH',
    title: 'Virtual Production & Unreal Engine',
    tagline: 'LED Volume Stages • Real-Time In-Camera VFX (ICVFX) • Virtual Pre-vis',
    summary: 'Merging live-action cinema lighting and optics with photorealistic real-time digital environments powered by Epic Games Unreal Engine.',
    icon: Icons.Virtual,
    accentGlow: 'rgba(59, 130, 246, 0.35)',
    capabilities: [
      {
        icon: Icons.Cpu,
        title: 'Unreal Engine 5 Real-Time',
        desc: 'Photorealistic real-time digital environments running synchronously on LED volume stages.',
      },
      {
        icon: Icons.Eye,
        title: 'In-Camera VFX (ICVFX)',
        desc: 'Live camera tracking with matched optical parallax and realistic interactive stage lighting.',
      },
      {
        icon: Icons.Layers,
        title: 'Virtual Pre-vis & Tech-vis',
        desc: 'Simulating complex camera tracks, focal lengths, and virtual set dimensions before shoot day.',
      },
      {
        icon: Icons.Package,
        title: 'Controlled Studio Environments',
        desc: 'Multi-location shooting under complete acoustic, optical, and environmental control.',
      },
    ],
    tools: ['Unreal Engine 5', 'In-Camera VFX (ICVFX)', 'LED Volume Stages', 'Real-Time Tracking'],
    deliveryScope: 'Virtual Studio ICVFX & Real-Time Production',
  },
  {
    number: '04',
    category: 'COMMERCIAL & AGENCY',
    title: 'Commercials & Branded Visual Media',
    tagline: 'Brand Storytelling • Director-Led Commercials • Creative Campaigns',
    summary: 'High-profile commercial campaigns for advertising studios and global brands, uniting cinematic visual fidelity with strategic audience engagement.',
    icon: Icons.Commercial,
    accentGlow: 'rgba(245, 158, 11, 0.35)',
    capabilities: [
      {
        icon: Icons.Clapper,
        title: 'Commercial Direction',
        desc: 'Dynamic cinematic commercials, brand films, and high-impact visual campaigns.',
      },
      {
        icon: Icons.Camera,
        title: 'Branded Documentaries',
        desc: 'Authentic human interest stories, corporate profiles, and mission-driven films.',
      },
      {
        icon: Icons.Script,
        title: 'Creative Concepts & Treatments',
        desc: 'Concept ideation, storyboard sequencing, and director treatment pitch decks.',
      },
      {
        icon: Icons.FilmRoll,
        title: 'Multi-Platform Broadcast',
        desc: 'High-turnaround delivery optimized across theatrical, broadcast TV, and digital platforms.',
      },
    ],
    tools: ['Director Treatments', 'Commercial Multicam', 'Studio Lighting Rigs', 'Agency Collaboration'],
    deliveryScope: 'Broadcast Commercials & Premium Branded Campaigns',
  },
  {
    number: '05',
    category: 'POST-PRODUCTION & FINISH',
    title: 'Editorial, Color Grading & Sound Design',
    tagline: 'DaVinci Resolve Color • Editorial Montage • Dolby Master Delivery',
    summary: 'Meticulous post-production suites designed to protect narrative rhythm, look integrity, and emotional impact through to theatrical delivery.',
    icon: Icons.Palette,
    accentGlow: 'rgba(168, 85, 247, 0.35)',
    capabilities: [
      {
        icon: Icons.Cut,
        title: 'Narrative Editorial Assembly',
        desc: 'Rhythmically sculpted montage for feature narratives, documentaries, and commercials.',
      },
      {
        icon: Icons.Palette,
        title: 'DaVinci Resolve Color Grading',
        desc: 'Bespoke cinematic look development, film emulation, tone sculpting, and HDR mastering.',
      },
      {
        icon: Icons.Sound,
        title: 'Sound Design & Acoustic Mixing',
        desc: 'Immersive soundscapes, dialogue restoration, foley design, and theatrical surround mixes.',
      },
      {
        icon: Icons.Package,
        title: 'Theatrical DCP Packaging',
        desc: 'DCI-compliant DCP authoring, ProRes 4444 XQ archives, and international streaming masters.',
      },
    ],
    tools: ['DaVinci Resolve Studio', 'Adobe Premiere Pro', 'Dolby Master Delivery', 'DCI DCP Packaging'],
    deliveryScope: 'Theatrical DCP, HDR & Dolby Master Exports',
  },
  {
    number: '06',
    category: 'INTERNATIONAL CO-PRODUCTION',
    title: 'Co-Production Packaging & Distribution',
    tagline: 'Australia–Nepal Infrastructure • Festival Roadmaps • Production Logistics',
    summary: 'Strategic packaging, location logistics, and festival pathways connecting filmmakers across Australia, South Asia, and premier international markets.',
    icon: Icons.Globe,
    accentGlow: 'rgba(16, 185, 129, 0.35)',
    capabilities: [
      {
        icon: Icons.Globe,
        title: 'Cross-Border Packaging',
        desc: 'Facilitating co-production packaging, crew arrangements, and international treaty setups.',
      },
      {
        icon: Icons.Mountain,
        title: 'Remote Permits & Local Fixers',
        desc: 'High-altitude logistics, permit clearance, and experienced mountain production crews.',
      },
      {
        icon: Icons.Commercial,
        title: 'Global Festival Pathways',
        desc: 'Targeted submission strategies for premier tier-one international film festivals.',
      },
      {
        icon: Icons.Script,
        title: 'EPK & Market Materials',
        desc: 'Theatrical teaser cutting, press kit design, and distributor screener packaging.',
      },
    ],
    tools: ['Co-Production Guidance', 'Festival Roadmaps', 'Permit Management', 'EPK Press Kits'],
    deliveryScope: 'Global Festival Circuits & International Co-Productions',
  },
];

export default function ServicesPage() {
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'Filmmaking Services & Production Practice — Gyan CineArt';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="services-page">
      {/* Dynamic Floating Ambient Random Lights matching the theme */}
      <div className="services-ambient-glow services-ambient-glow--1" aria-hidden="true" />
      <div className="services-ambient-glow services-ambient-glow--2" aria-hidden="true" />
      <div className="services-ambient-glow services-ambient-glow--3" aria-hidden="true" />

      {/* 1. Hero Section with Glowing Accents */}
      <section className="services-hero" aria-label="Services Overview">
        <div className="container">
          <div
            ref={heroRef}
            className={`services-hero__content ${heroVisible ? 'services-hero__content--visible' : ''}`}
          >
            <div className="services-hero__badge">
              <span className="hero-badge__glow-dot" />
              <span className="hero-badge__text">FILMMAKING &amp; PRODUCTION PRACTICE</span>
            </div>

            <h1 className="cinema-heading services-hero__title">
              WHAT WE DO<span className="accent-dot">.</span>
            </h1>

            <p className="services-hero__lead">
              Gyan CineArt operates between Sydney and Kathmandu, delivering specialized film directing, high-altitude cinematography, Unreal Engine virtual production, and international co-productions.
            </p>

            {/* Quick Capability Feature Row */}
            <div className="services-hero__feature-strip">
              <div className="feature-strip__item">
                <div className="feature-strip__icon"><Icons.Clapper /></div>
                <div className="feature-strip__info">
                  <span className="feature-strip__label">DIRECTING &amp; STORY</span>
                  <span className="feature-strip__sub">Character Dramaturgy</span>
                </div>
              </div>

              <div className="feature-strip__divider" />

              <div className="feature-strip__item">
                <div className="feature-strip__icon"><Icons.Camera /></div>
                <div className="feature-strip__info">
                  <span className="feature-strip__label">RED &amp; ARRI SYSTEMS</span>
                  <span className="feature-strip__sub">Naturalistic Optics</span>
                </div>
              </div>

              <div className="feature-strip__divider" />

              <div className="feature-strip__item">
                <div className="feature-strip__icon"><Icons.Virtual /></div>
                <div className="feature-strip__info">
                  <span className="feature-strip__label">VIRTUAL PRODUCTION</span>
                  <span className="feature-strip__sub">Unreal Engine 5 ICVFX</span>
                </div>
              </div>

              <div className="feature-strip__divider" />

              <div className="feature-strip__item">
                <div className="feature-strip__icon"><Icons.Globe /></div>
                <div className="feature-strip__info">
                  <span className="feature-strip__label">GLOBAL CO-PRODUCTIONS</span>
                  <span className="feature-strip__sub">Sydney ⇄ Kathmandu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Grid (Visual Cards with Glowing Icons & Capability Micro-Cards) */}
      <section className="services-showcase-section section" aria-label="Core Services">
        <div className="container">
          <div className="services-cards-grid">
            {services.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <article key={service.title} className="sp-card cinematic-card">
                  {/* Card Top Glow & Ambient Flare */}
                  <div
                    className="sp-card__ambient-glow"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${service.accentGlow} 0%, transparent 70%)` }}
                  />

                  {/* Header Row: Category Kicker + (Icon Badge & Title on Same Line) */}
                  <div className="sp-card__top">
                    <span className="sp-card__category">{service.category}</span>
                    <div className="sp-card__heading-row">
                      <div className="sp-card__icon-badge">
                        <ServiceIcon />
                      </div>
                      <h2 className="sp-card__title">{service.title}</h2>
                    </div>
                  </div>

                  {/* Tagline */}
                  <div className="sp-card__tagline">
                    <span className="tagline-spark">✦</span>
                    <span>{service.tagline}</span>
                  </div>

                  {/* Concise Summary */}
                  <p className="sp-card__summary">{service.summary}</p>

                  {/* Visual Capability Micro-Cards Grid (2x2) */}
                  <div className="sp-card__capabilities-grid">
                    {service.capabilities.map((cap, idx) => {
                      const CapIcon = cap.icon;
                      return (
                        <div key={idx} className="capability-micro-card">
                          <div className="cap-micro__icon">
                            <CapIcon />
                          </div>
                          <div className="cap-micro__content">
                            <h3 className="cap-micro__title">{cap.title}</h3>
                            <p className="cap-micro__desc">{cap.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Tools & Standards Pill Row */}
                  <div className="sp-card__footer">
                    <div className="sp-card__tools-row">
                      <span className="tools-label">STANDARDS &amp; TOOLS:</span>
                      <div className="tools-pills">
                        {service.tools.map((tool) => (
                          <span key={tool} className="tool-pill">
                            <span className="pill-dot">•</span>
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="sp-card__scope-row">
                      <span className="scope-label">DELIVERY SCOPE:</span>
                      <span className="scope-badge">{service.deliveryScope}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Directing Approach & Framework with Visual Symbols */}
      <section className="services-practice-section section" aria-label="Directing Practice Framework">
        <div className="container">
          <div className="practice-header">
            <div className="label-badge">Directing Philosophy</div>
            <h2 className="cinema-heading practice-title">
              OUR DIRECTORIAL APPROACH<span className="accent-dot">.</span>
            </h2>
            <p className="practice-lead">
              Centering truth in performance, disciplined camera placement, and authentic emotional arcs.
            </p>
          </div>

          <div className="practice-grid">
            <div className="practice-card cinematic-card">
              <div className="practice-card__header">
                <div className="practice-card__icon"><Icons.Drama /></div>
                <h3 className="practice-card__title">Character &amp; Performance</h3>
              </div>
              <p className="practice-card__desc">
                Directing from character objectives, emotional vulnerability, and unspoken subtext. We create an environment where actors make specific, truthful, and deeply connected choices without theatrical artificiality.
              </p>
              <div className="practice-card__tags">
                <span className="practice-mini-tag">Subtext Motivation</span>
                <span className="practice-mini-tag">Rehearsal Discipline</span>
              </div>
            </div>

            <div className="practice-card cinematic-card">
              <div className="practice-card__header">
                <div className="practice-card__icon"><Icons.Camera /></div>
                <h3 className="practice-card__title">Visual Storytelling</h3>
              </div>
              <p className="practice-card__desc">
                Framing, composition, camera movement, and silence serve dramatic progression rather than decoration. Restrained cinematography designed to mirror the internal psychology of the narrative.
              </p>
              <div className="practice-card__tags">
                <span className="practice-mini-tag">Compositional Rhythm</span>
                <span className="practice-mini-tag">Restrained Lighting</span>
              </div>
            </div>

            <div className="practice-card cinematic-card">
              <div className="practice-card__header">
                <div className="practice-card__icon"><Icons.Script /></div>
                <h3 className="practice-card__title">Dramaturgy &amp; Story</h3>
              </div>
              <p className="practice-card__desc">
                Developing screenplays with rigorous structural progression, dimensional character arcs, and thematic clarity. Exploring cross-cultural tensions, migration, identity, and family dynamics.
              </p>
              <div className="practice-card__tags">
                <span className="practice-mini-tag">Dramaturgical Depth</span>
                <span className="practice-mini-tag">Structural Pacing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Production Process Pipeline (Visual 5-Stage Step Flow) */}
      <section className="services-pipeline-section section" aria-label="Production Pipeline">
        <div className="container">
          <div className="pipeline-header">
            <div className="label-badge">Production Workflow</div>
            <h2 className="cinema-heading pipeline-title">
              THE 5-PHASE PRODUCTION PIPELINE<span className="accent-dot">.</span>
            </h2>
            <p className="pipeline-lead">
              A transparent, battle-tested production lifecycle from initial concept through global theatrical release.
            </p>
          </div>

          <div className="pipeline-flow-grid">
            <div className="pipeline-step-card cinematic-card">
              <div className="pipeline-step__num">PHASE 01</div>
              <div className="pipeline-step__icon"><Icons.Script /></div>
              <h3 className="pipeline-step__title">Development &amp; Script</h3>
              <p className="pipeline-step__desc">Concept ideation, beat outlining, treatments, and final shooting screenplay revisions.</p>
            </div>

            <div className="pipeline-step-arrow">➔</div>

            <div className="pipeline-step-card cinematic-card">
              <div className="pipeline-step__num">PHASE 02</div>
              <div className="pipeline-step__icon"><Icons.Layers /></div>
              <h3 className="pipeline-step__title">Pre-Production &amp; Tech-Vis</h3>
              <p className="pipeline-step__desc">Casting, rehearsals, location scouting, virtual pre-vis, and crew logistics.</p>
            </div>

            <div className="pipeline-step-arrow">➔</div>

            <div className="pipeline-step-card cinematic-card">
              <div className="pipeline-step__num">PHASE 03</div>
              <div className="pipeline-step__icon"><Icons.Camera /></div>
              <h3 className="pipeline-step__title">Principal Photography</h3>
              <p className="pipeline-step__desc">Directorial execution, RED &amp; ARRI systems, disciplined lighting, and on-set operations.</p>
            </div>

            <div className="pipeline-step-arrow">➔</div>

            <div className="pipeline-step-card cinematic-card">
              <div className="pipeline-step__num">PHASE 04</div>
              <div className="pipeline-step__icon"><Icons.Virtual /></div>
              <h3 className="pipeline-step__title">Virtual &amp; VFX Stages</h3>
              <p className="pipeline-step__desc">Unreal Engine 5 LED volume stages, real-time ICVFX, and CG environment integration.</p>
            </div>

            <div className="pipeline-step-arrow">➔</div>

            <div className="pipeline-step-card cinematic-card">
              <div className="pipeline-step__num">PHASE 05</div>
              <div className="pipeline-step__icon"><Icons.Palette /></div>
              <h3 className="pipeline-step__title">Post, Color &amp; DCP</h3>
              <p className="pipeline-step__desc">Editorial montage, DaVinci Resolve color mastering, Dolby sound, and theatrical delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Production Infrastructure: Sydney & Kathmandu */}
      <section className="services-hubs-section section" aria-label="Production Bases">
        <div className="container">
          <div className="hubs-card cinematic-card">
            <div className="hubs-header">
              <span className="hubs-badge">CROSS-BORDER PRODUCTION BASES</span>
              <h2 className="cinema-heading hubs-title">
                AUSTRALIA &amp; NEPAL INFRASTRUCTURE<span className="accent-dot">.</span>
              </h2>
              <p className="hubs-sublead">
                Bridging Australian studio facilities with Himalayan remote production capabilities.
              </p>
            </div>

            <div className="hubs-grid">
              <div className="hub-item">
                <div className="hub-item__header">
                  <div className="hub-pin"><Icons.Pin /></div>
                  <div>
                    <span className="hub-city">SYDNEY, AUSTRALIA</span>
                    <span className="hub-sub">Creative Direction &amp; Post Suites</span>
                  </div>
                </div>
                <p className="hub-desc">
                  Screenplay development, commercial campaign direction, Unreal Engine virtual production direction, and editorial/color grading suites.
                </p>
                <div className="hub-capabilities">
                  <span className="hub-tag"><Icons.Check /> Commercial Production</span>
                  <span className="hub-tag"><Icons.Check /> Virtual Production Studios</span>
                  <span className="hub-tag"><Icons.Check /> Color &amp; Master Suites</span>
                </div>
              </div>

              <div className="hub-divider" />

              <div className="hub-item">
                <div className="hub-item__header">
                  <div className="hub-pin"><Icons.Pin /></div>
                  <div>
                    <span className="hub-city">KATHMANDU, NEPAL</span>
                    <span className="hub-sub">High-Altitude Production &amp; Gear</span>
                  </div>
                </div>
                <p className="hub-desc">
                  Feature production coordination, high-altitude mountain location scouting, RED Authorized rental workflows, and cross-border logistical support.
                </p>
                <div className="hub-capabilities">
                  <span className="hub-tag"><Icons.Check /> RED Authorized Rental Workflows</span>
                  <span className="hub-tag"><Icons.Check /> High-Altitude Expedition Crews</span>
                  <span className="hub-tag"><Icons.Check /> Local Fixers &amp; Permits</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Collaboration CTA */}
      <section className="services-cta-section section" aria-label="Contact and Collaboration">
        <div className="container">
          <div className="services-cta-card cinematic-card">
            <div className="services-cta-content">
              <div className="services-cta-icon-badge">
                <Icons.Clapper />
              </div>
              <span className="services-cta-badge">LET'S COLLABORATE</span>
              <h2 className="cinema-heading services-cta-title">
                BRING YOUR VISION TO SCREEN<span className="accent-dot">.</span>
              </h2>
              <p className="services-cta-desc">
                Whether developing an original screenplay, mounting a remote feature expedition, or planning an Unreal Engine virtual production, our team is ready to collaborate.
              </p>
              <div className="services-cta-actions">
                <Link to="/contact" className="btn-gold-primary">
                  <span>GET IN TOUCH</span>
                  <span>→</span>
                </Link>
                <Link to="/about" className="btn-cinema-outline">
                  <span>ABOUT &amp; CREATIVE TEAM</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
