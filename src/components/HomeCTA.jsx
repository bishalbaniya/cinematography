import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import './HomeCTA.css';

export default function HomeCTA() {
  const [ref, visible] = useInView();

  return (
    <section className="home-cta" aria-label="Start a Project">
      <div className="container">
        <div ref={ref} className={`home-cta__inner cinematic-card ${visible ? 'home-cta--visible' : ''}`}>
          <Badge variant="default">Collaborate With Us</Badge>

          <h2 className="cinema-heading home-cta__headline">
            LET'S CREATE SOMETHING AMAZING<span className="accent-dot">.</span>
          </h2>

          <p className="home-cta__sub">
            Ready to bring your cinematic vision to life? Connect with our team across Sydney and Kathmandu.
          </p>

          <div className="home-cta__actions">
            <Button asChild size="lg" className="home-cta__btn">
              <Link to="/contact">
                <span>GET IN TOUCH / START A PROJECT</span>
                <span>→</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
