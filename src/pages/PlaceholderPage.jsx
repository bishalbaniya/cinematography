import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import './PlaceholderPage.css';

const pageData = {
  '/services': {
    title: 'SERVICES',
    category: 'Film Production Capabilities',
    headline: 'IN-DEPTH SERVICES PIPELINE',
    description: 'We are preparing a comprehensive breakdown of our complete film production workflows — from script analysis and high-altitude location logistics to virtual production suites and global distribution strategies.',
    highlights: ['Pre-Production & Script Lab', 'Cinematography & Camera Packages', 'DaVinci Color & Sound Suites', 'Talent & Crew Sourcing (SYD/KTM)', 'Festival & Theatrical Delivery'],
  },
  '/work': {
    title: 'PORTFOLIO',
    category: 'Curated Filmography',
    headline: 'FULL CATALOGUE & CASE STUDIES',
    description: 'Our full portfolio of feature films, international documentaries, and commercial visual productions is currently being updated with behind-the-scenes galleries, technical camera specs, and trailers.',
    highlights: ['Prakash (2021) Full Case Study', 'Heart in a Box Documentary', 'Multimatte Virtual Stage Reels', 'High-Altitude Himalayan Productions', 'Commercial & Music Video Archive'],
  },
  '/about': {
    title: 'ABOUT',
    category: 'Creative Philosophy & Story',
    headline: 'THE STORY OF GYAN CINEART',
    description: 'Discover the full story of our dual-hub production company connecting Australia and Nepal, the creative journey of filmmaker Gyan Thapa, and our core mission to produce cinema that crosses borders.',
    highlights: ['Director & DP Biography', 'Sydney & Kathmandu Operations', 'Production Philosophy & Values', 'Awards & Festival Honors', 'Collaborative Network'],
  },
  '/contact': {
    title: 'CONTACT',
    category: 'Inquiries & Collaborations',
    headline: "LET'S CREATE SOMETHING AMAZING",
    description: 'Our dedicated booking suite and project scoping portal is coming soon. In the meantime, you can reach out to our team directly via email or phone for new projects and collaborations.',
    highlights: ['Direct Email: info@gyancineart.com', 'Phone: +61 492 368 193', 'Locations: Sydney (SYD) & Kathmandu (KTM)', 'Available: Mon - Fri (9AM - 6PM AEST)', 'Response Time: Within 24 hours'],
  },
};

export default function PlaceholderPage() {
  const location = useLocation();
  const current = pageData[location.pathname] || {
    title: 'PAGE',
    category: 'Section Overview',
    headline: 'COMING SOON',
    description: 'This section is currently under development. Please check back soon.',
    highlights: ['Production in progress'],
  };

  useEffect(() => {
    document.title = `${current.title} — Gyan CineArt`;
    window.scrollTo(0, 0);
  }, [current.title]);

  return (
    <main className="subpage">
      <div className="container subpage__container">
        {/* Hero Card */}
        <div className="subpage__card cinematic-card">
          <div className="label-badge">{current.category}</div>

          <h1 className="cinema-heading subpage__headline">
            {current.headline}<span className="accent-dot">.</span>
          </h1>

          <div className="subpage__status-pill">
            <span className="pulse-dot" />
            <span>DETAILED SECTION COMING SOON</span>
          </div>

          <p className="subpage__description">
            {current.description}
          </p>

          {/* Highlights Checklist */}
          <div className="subpage__highlights">
            <span className="subpage__highlights-title">What's arriving in this section:</span>
            <ul className="subpage__list">
              {current.highlights.map((item, idx) => (
                <li key={idx} className="subpage__list-item">
                  <span className="list-icon">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Action */}
          <div className="subpage__actions">
            <Link to="/" className="btn-gold-primary">
              <span>← RETURN TO HOMEPAGE</span>
            </Link>
            {location.pathname !== '/contact' && (
              <Link to="/contact" className="btn-gold-outline">
                <span>GET IN TOUCH DIRECTLY</span>
                <span>→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
