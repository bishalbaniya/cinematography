import { useEffect } from 'react';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import PeopleSection from '../components/PeopleSection';
import ApproachTimeline from '../components/ApproachTimeline';
import './AboutPage.css';

export default function AboutPage() {
  const { siteData } = useSiteData();
  const [heroRef, heroVisible] = useInView();

  useEffect(() => {
    document.title = 'About & People — Gyan CineArt';
  }, []);

  const about = siteData.about || {
    title: 'WHO WE ARE',
    lead: 'Gyan CineArt is an international boutique film production company operating between Sydney, Australia and Kathmandu, Nepal. We craft high-impact feature films, humanistic documentaries, commercial visual narratives, and pioneering virtual productions that transcend geographic and cultural boundaries.',
    quote: '"Our philosophy is grounded in cinematic truth—sculpting natural light, embracing raw Himalayan landscapes, and pushing the boundaries of modern optical storytelling."',
  };

  return (
    <main className="about-page">
      {/* 1. About Hero Section */}
      <section className="about-hero" aria-label="About Gyan CineArt">
        <div className="container">
          <div ref={heroRef} className={`about-hero__content ${heroVisible ? 'about-hero__content--visible' : ''}`}>
            <h1 className="cinema-heading about-hero__title">
              {about.title}<span className="accent-dot">.</span>
            </h1>
            <p className="about-hero__lead">
              {about.lead}
            </p>

            <div className="about-hero__quote">
              <span className="about-hero__quote-bar" />
              <p className="about-hero__quote-text">
                {about.quote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Creative Team / People Showcase */}
      <PeopleSection
        showHeader={true}
        title="KEY CREATIVE VOICES"
        compact={true}
      />

      {/* 3. 5-Step Filmmaking Approach (Cinematic Pipeline Flow) */}
      <section className="about-approach section" aria-label="Our 5-Step Filmmaking Approach">
        <div className="container">
          <div className="about-section__header">
            <div className="about-section__eyebrow">
              <span className="eyebrow-spark">✦</span>
              <span>METHODOLOGY &amp; EXECUTION</span>
            </div>
            <h2 className="cinema-heading about-section__title">
              OUR APPROACH<span className="accent-dot">.</span>
            </h2>
            <p className="about-section__lead">
              A disciplined, end-to-end framework from early spark of conception through to global theatrical delivery.
            </p>
          </div>

          <ApproachTimeline steps={siteData.approach || []} />
        </div>
      </section>
    </main>
  );
}
