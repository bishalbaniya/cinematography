import { useEffect, useRef } from 'react';
import './CinematicParticles.css';

export default function CinematicParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Create 45 ambient cinematic embers & bokeh particles
    const particleCount = 48;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() < 0.25 ? Math.random() * 5 + 3 : Math.random() * 2 + 0.8, // mix of bokeh orbs and dust embers
        isBokeh: Math.random() < 0.3,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.45 + 0.15), // drift upwards
        alpha: Math.random() * 0.5 + 0.15,
        baseAlpha: Math.random() * 0.45 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulseOffset: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.6 ? 38 : Math.random() < 0.8 ? 32 : 44, // warm amber/gold hues (32-44)
      });
    }

    let isVisible = true;
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let time = 0;
    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Render floating light motes
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];

        // Motion physics: upward drift with gentle sinusoidal horizontal sway
        p.y += p.vy;
        p.x += p.vx + Math.sin(time + p.pulseOffset) * 0.25;

        // Pulse opacity
        const pulse = (Math.sin(time * 2 + p.pulseOffset) + 1) * 0.5;
        p.alpha = p.baseAlpha * (0.6 + 0.4 * pulse);

        // Wrap around boundaries
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isBokeh) {
          // Soft out-of-focus bokeh disc
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2);
          grad.addColorStop(0, `hsla(${p.hue}, 85%, 62%, ${p.alpha * 0.7})`);
          grad.addColorStop(0.5, `hsla(${p.hue}, 90%, 55%, ${p.alpha * 0.3})`);
          grad.addColorStop(1, `hsla(${p.hue}, 95%, 45%, 0)`);
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          // Crisp glowing ember
          ctx.shadowBlur = 10;
          ctx.shadowColor = `hsla(${p.hue}, 90%, 60%, ${p.alpha})`;
          ctx.fillStyle = `hsla(${p.hue}, 95%, 72%, ${p.alpha})`;
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div className="cinematic-bg-container" aria-hidden="true">
      {/* Warm ambient bokeh glows in the background */}
      <div className="cinematic-bg-glow cinematic-bg-glow--top-right" />
      <div className="cinematic-bg-glow cinematic-bg-glow--bottom-left" />
      <div className="cinematic-bg-glow cinematic-bg-glow--center" />
      {/* Canvas for floating light particles */}
      <canvas ref={canvasRef} className="cinematic-particles-canvas" />
      {/* Subtle cinematic vignette overlay */}
      <div className="cinematic-vignette" />
    </div>
  );
}
