import { useInView } from '../hooks/useAnimations';
import './StatsSection.css';

const statsData = [
  {
    value: '10+',
    label: 'YEARS EXPERIENCE',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="m4 4 3 4"></path>
        <path d="m11 4 3 4"></path>
        <path d="m18 4 2 3"></path>
        <path d="M2 8h20"></path>
      </svg>
    ),
  },
  {
    value: '25+',
    label: 'PROJECTS COMPLETED',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
        <circle cx="12" cy="13" r="3"></circle>
      </svg>
    ),
  },
  {
    value: '12+',
    label: 'AWARDS & NOMINATIONS',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
        <path d="M4 22h16"></path>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
      </svg>
    ),
  },
  {
    value: 'GLOBAL',
    label: 'COLLABORATIONS',
    icon: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
      </svg>
    ),
  },
];

export default function StatsSection() {
  const [ref, visible] = useInView();

  return (
    <section className="stats-bar section" aria-label="Proven Industry Achievements">
      <div className="container">
        {/* 4 Stats with Golden Outline Icons */}
        <div ref={ref} className={`stats-bar__grid ${visible ? 'stats-bar--visible' : ''}`}>
          {statsData.map((stat, i) => (
            <div
              key={stat.label}
              className="stats-bar__item"
              style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
            >
              <div className="stats-bar__icon" aria-hidden="true">
                {stat.icon}
              </div>
              <div className="stats-bar__details">
                <span className="stats-bar__value">{stat.value}</span>
                <span className="stats-bar__label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Golden Glowing Divider Line with "STORIES BEYOND BORDERS" from Reference Image */}
        <div className="stats-bar__radiant-beam">
          <div className="beam-line" />
          <span className="beam-text">S T O R I E S &nbsp; B E Y O N D &nbsp; B O R D E R S</span>
          <div className="beam-line" />
        </div>
      </div>
    </section>
  );
}
