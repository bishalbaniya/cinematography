import { useEffect, useRef, useState } from 'react';
import './ApproachTimeline.css';

export default function ApproachTimeline({ steps = [] }) {
  const containerRef = useRef(null);
  
  const isReducedMotion = () => {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const [progress, setProgress] = useState(() => isReducedMotion() ? 1 : 0);
  const [activeIndex, setActiveIndex] = useState(() => isReducedMotion() ? (steps.length || 5) - 1 : -1);
  const [isFullyComplete, setIsFullyComplete] = useState(() => isReducedMotion());

  useEffect(() => {
    if (isReducedMotion()) return;

    let ticking = false;

    const updateScrollProgress = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start progressing when section top is 80% down the screen
      // Complete when section center is above 35% of the screen
      const startOffset = windowHeight * 0.78;
      const endOffset = windowHeight * 0.35;
      const totalDist = rect.height + (startOffset - endOffset);
      const scrolled = startOffset - rect.top;

      const raw = Math.min(Math.max(scrolled / totalDist, 0), 1);
      setProgress(raw);

      // Determine active and completed phases
      if (raw <= 0.04) {
        setActiveIndex(-1);
        setIsFullyComplete(false);
      } else {
        // Calculate step threshold: 5 steps mapped smoothly across 0 to 1
        const count = steps.length || 5;
        const current = Math.min(Math.floor(raw * count), count - 1);
        setActiveIndex(current);
        setIsFullyComplete(raw >= 0.92);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [steps.length]);

  return (
    <div
      ref={containerRef}
      className={`about-approach__timeline ${progress > 0 ? 'about-approach__timeline--active' : ''} ${isFullyComplete ? 'about-approach__timeline--complete' : ''}`}
      style={{ '--timeline-progress': `${Math.round(progress * 100)}%` }}
    >
      {/* Background Track with Dynamic Gold Progress Fill */}
      <div className="about-approach__track" aria-hidden="true">
        <div
          className="about-approach__track-fill"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Responsive Vertical Track for Mobile Viewports */}
      <div className="about-approach__track-vertical" aria-hidden="true">
        <div
          className="about-approach__track-fill-vertical"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="about-approach__grid">
        {steps.map((step, idx) => {
          const stepNumber = step.step || String(idx + 1).padStart(2, '0');
          // Node threshold is reached when progress covers its fractional segment
          const threshold = (idx + 0.5) / (steps.length || 5);
          const isPassed = progress >= threshold;
          const isActive = activeIndex === idx;
          const isCompleted = isPassed || (idx < activeIndex);

          let nodeState = 'pending';
          if (isActive) nodeState = 'active';
          else if (isCompleted) nodeState = 'completed';

          return (
            <div
              key={stepNumber}
              className={`about-step-node about-step-node--${nodeState}`}
              data-phase={stepNumber}
            >
              <div className="about-step-node__marker">
                <span className={`node-marker__dot node-marker__dot--${nodeState}`}>
                  {nodeState === 'completed' && <span className="marker-check">✓</span>}
                  {nodeState === 'active' && <span className="marker-pulse-glow" />}
                </span>
                <span className="node-marker__label">
                  PHASE {stepNumber}
                </span>
              </div>

              <div className={`about-step-card about-step-card--${nodeState}`}>
                <div className="about-step-card__top">
                  <span className="about-step-num">{stepNumber}</span>
                  {isActive && <span className="card-live-indicator">ACTIVE PHASE</span>}
                  {nodeState === 'completed' && <span className="card-done-indicator">COMPLETE</span>}
                </div>
                <h3 className="about-step-title">{step.title}</h3>
                <p className="about-step-desc">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Production Pipeline Completed Status Banner */}
      <div className={`timeline-completion-banner ${isFullyComplete ? 'timeline-completion-banner--visible' : ''}`}>
        <span className="completion-spark">✦</span>
        <span>PRODUCTION PIPELINE FULLY EXECUTED &amp; DELIVERY-READY</span>
      </div>
    </div>
  );
}
