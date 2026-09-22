import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import './StatsSection.css';

export default function StatsSection() {
  const [ref, visible] = useInView();

  return (
    <section className="stats section" aria-label="Achievements">
      <div className="container">
        <div ref={ref} className={`stats__grid ${visible ? 'stats__grid--visible' : ''}`}>
          {siteData.stats.map((stat, i) => (
            <div
              key={i}
              className="stats__item"
              style={{ transitionDelay: `${0.1 + i * 0.15}s` }}
            >
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
