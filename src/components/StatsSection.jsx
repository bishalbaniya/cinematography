import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './StatsSection.css';

export default function StatsSection() {
  const [ref, visible] = useInView();

  return (
    <section className="stats-bar section" aria-label="Proven Industry Achievements">
      <div className="container">
        <div ref={ref} className={`stats-bar__grid ${visible ? 'stats-bar--visible' : ''}`}>
          {siteData.stats.map((stat, i) => (
            <div
              key={stat.id || stat.label}
              className="stats-bar__item"
              style={{ '--enter-delay': `${0.04 + i * 0.05}s` }}
            >
              <span className="stats-bar__value">{stat.value}</span>
              <span className="stats-bar__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
