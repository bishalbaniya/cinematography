import { useInView } from '../hooks/useAnimations';
import './SectionHeading.css';

export default function SectionHeading({ label, title, description, align = 'left' }) {
  const [ref, visible] = useInView();

  return (
    <div
      ref={ref}
      className={`section-heading section-heading--${align} ${visible ? 'section-heading--visible' : ''}`}
    >
      {label && <span className="section-heading__label label">{label}</span>}
      {title && (
        <h2 className="section-heading__title">
          {Array.isArray(title)
            ? title.map((line, i) => <span key={i}>{line}</span>)
            : title}
        </h2>
      )}
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
