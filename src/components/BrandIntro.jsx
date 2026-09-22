import { useInView } from '../hooks/useAnimations';
import { siteData } from '../data/siteData';
import './BrandIntro.css';

export default function BrandIntro() {
  const [ref, visible] = useInView();
  const [valRef, valVisible] = useInView();

  return (
    <section className="brand-intro section" aria-label="About Gyan CineArt">
      <div className="container">
        <div ref={ref} className={`brand-intro__content ${visible ? 'brand-intro__content--visible' : ''}`}>
          <span className="brand-intro__label label">About Gyan CineArt</span>

          <h2 className="brand-intro__statement">
            {siteData.brand.heroTagline}
          </h2>

          <div className="brand-intro__rule" />

          <p className="brand-intro__desc">
            Gyan CineArt is a film production and cinematography company 
            based in Australia and Nepal, dedicated to visual storytelling 
            that transcends boundaries. We bridge creativity and resources 
            to create powerful stories for the world.
          </p>
        </div>

        {/* Values */}
        <div ref={valRef} className={`brand-intro__values ${valVisible ? 'brand-intro__values--visible' : ''}`}>
          {siteData.values.map((value, i) => (
            <div
              key={value.title}
              className="brand-intro__value"
              style={{ transitionDelay: `${0.15 + i * 0.12}s` }}
            >
              <h3 className="brand-intro__value-title">{value.title}</h3>
              <p className="brand-intro__value-desc">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
