import { siteData } from '../data/siteData';
import { useInView } from '../hooks/useAnimations';
import SectionHeading from './SectionHeading';
import './ServicesSection.css';

function ServiceCard({ service, index }) {
  const [ref, visible] = useInView();

  return (
    <article
      ref={ref}
      className={`service-card ${visible ? 'service-card--visible' : ''}`}
      style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
    >
      <div className="service-card__number">
        <span>{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="service-card__content">
        <h3 className="service-card__title">{service.title}</h3>
        <div className="service-card__rule" />
        <p className="service-card__desc">{service.description}</p>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section className="services section" id="services" aria-label="Film Production Services">
      <div className="container">
        <SectionHeading
          label="What We Do"
          title={['Film Production', 'Services']}
          description="End-to-end film production — from the first idea to the final frame reaching audiences worldwide."
        />

        <div className="services__grid">
          {siteData.services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Impact statement */}
        <div className="services__impact">
          <blockquote className="services__impact-quote">
            {siteData.brand.impactStatement}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
