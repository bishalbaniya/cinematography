import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import PeopleSection from '../components/PeopleSection';
import './AboutPage.css';

export default function AboutPage() {
  const [heroRef, heroVisible] = useInView();
  const [approachRef, approachVisible] = useInView();
  const [valuesRef, valuesVisible] = useInView();

  useEffect(() => {
    document.title = 'About & People — Gyan CineArt';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-page">
      {/* 1. About Hero Section */}
      <section className="about-hero" aria-label="About Gyan CineArt">
        <div className="container">
          <div ref={heroRef} className={`about-hero__content ${heroVisible ? 'about-hero__content--visible' : ''}`}>
            <div className="label-badge">About Gyan CineArt</div>
            <h1 className="cinema-heading about-hero__title">
              WHO WE ARE<span className="accent-dot">.</span>
            </h1>
            <p className="about-hero__lead">
              Gyan CineArt is an international boutique film production company operating between Sydney, Australia and Kathmandu, Nepal. We craft high-impact feature films, humanistic documentaries, commercial visual narratives, and pioneering virtual productions that transcend geographic and cultural boundaries.
            </p>

            <div className="about-hero__quote">
              <span className="about-hero__quote-bar" />
              <p className="about-hero__quote-text">
                "Our philosophy is grounded in cinematic truth—sculpting natural light, embracing raw Himalayan landscapes, and pushing the boundaries of modern optical storytelling."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Pillars & Philosophy */}
      <section className="about-values section" aria-label="Our Philosophy & Core Pillars">
        <div className="container">
          <div className="about-section__header">
            <div className="label-badge">Creative Vision</div>
            <h2 className="cinema-heading about-section__title">
              OUR PHILOSOPHY<span className="accent-dot">.</span>
            </h2>
          </div>

          <div ref={valuesRef} className={`about-values__grid ${valuesVisible ? 'about-values__grid--visible' : ''}`}>
            {siteData.values.map((val, idx) => (
              <div key={val.title} className="about-val-card cinematic-card">
                <span className="about-val-num">0{idx + 1}</span>
                <h3 className="about-val-title">{val.title}</h3>
                <span className="about-val-tagline">{val.tagline}</span>
                <p className="about-val-desc">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 5-Step Filmmaking Approach */}
      <section className="about-approach section" aria-label="Our 5-Step Filmmaking Approach">
        <div className="container">
          <div className="about-section__header">
            <div className="label-badge">Production Pipeline</div>
            <h2 className="cinema-heading about-section__title">
              OUR APPROACH<span className="accent-dot">.</span>
            </h2>
            <p className="about-section__lead">
              A disciplined, end-to-end framework from early spark of conception through to global theatrical delivery.
            </p>
          </div>

          <div ref={approachRef} className={`about-approach__list ${approachVisible ? 'about-approach__list--visible' : ''}`}>
            {siteData.approach.map((step) => (
              <div key={step.step} className="about-step-card cinematic-card">
                <div className="about-step-num">{step.step}</div>
                <div className="about-step-info">
                  <h3 className="about-step-title">{step.title}</h3>
                  <p className="about-step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Creative Team / People Showcase */}
      <PeopleSection
        showHeader={true}
        title="OUR PEOPLE &amp; CREATIVE TEAM"
        badge="Filmmakers &amp; Artists"
      />

      {/* 5. Bottom Call to Action */}
      <section className="about-cta section">
        <div className="container">
          <div className="about-cta__card cinematic-card">
            <div className="label-badge">Get In Touch</div>
            <h2 className="cinema-heading about-cta__title">
              LET'S CREATE SOMETHING TOGETHER<span className="accent-dot">.</span>
            </h2>
            <p className="about-cta__desc">
              Have a feature film, commercial, or documentary project? Our team is ready to collaborate.
            </p>
            <div className="about-cta__actions">
              <Link to="/contact" className="btn-gold-primary">
                <span>START A PROJECT INQUIRY</span>
                <span>→</span>
              </Link>
              <Link to="/portfolio" className="btn-gold-outline">
                <span>EXPLORE OUR WORK</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
