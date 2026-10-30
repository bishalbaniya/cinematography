import './CinematicParticles.css';

// Flat backdrop: no bokeh orbs or ember particles, just the vignette.
export default function CinematicParticles() {
  return (
    <div className="cinematic-bg-container" aria-hidden="true">
      <div className="cinematic-vignette" />
    </div>
  );
}
