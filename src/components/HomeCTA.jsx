import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { useSiteData } from '../context/useSiteData';
import { Button } from '@/components/ui/button';
import './HomeCTA.css';

export default function HomeCTA() {
  const { siteData } = useSiteData();
  const [ref, visible] = useInView();

  const cta = siteData.cta || {
    headline: "LET'S CREATE SOMETHING AMAZING.",
    sub: 'Ready to bring your cinematic vision to life? Connect with our team across Sydney and Kathmandu.',
    buttonText: 'GET IN TOUCH / START A PROJECT',
    buttonLink: '/contact',
  };

  return (
    <section className="home-cta" aria-label="Start a Project">
      <div className="container">
        <div ref={ref} className={`home-cta__inner ${visible ? 'home-cta--visible' : ''}`}>
          <h2 className="cinema-heading home-cta__headline">
            {cta.headline}<span className="accent-dot">.</span>
          </h2>

          <p className="home-cta__sub">
            {cta.sub}
          </p>

          <div className="home-cta__actions">
            <Button asChild size="lg" className="home-cta__btn">
              <Link to={cta.buttonLink || '/contact'}>
                <span>{cta.buttonText || 'GET IN TOUCH / START A PROJECT'}</span>
                <span>→</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
