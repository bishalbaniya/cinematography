import { useEffect } from 'react';
import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import PeopleSection from '../components/PeopleSection';
import './AboutPage.css';

export default function AboutPage() {
  const [heroRef, heroVisible] = useInView();
  const [approachRef, approachVisible] = useInView();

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

      {/* 2. Creative Team / People Showcase */}
      <PeopleSection
        showHeader={true}
        title="KEY CREATIVE VOICES"
        badge="Directors • Producers • Cinematographers"
      />

      {/* 3. 5-Step Filmmaking Approach (Placed just before CTA) */}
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
    </main>
  );
}
