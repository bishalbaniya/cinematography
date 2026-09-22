import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useAnimations';
import './PersonItem.css';

export default function PersonItem({ person, size = 'standard' }) {
  const [ref, visible] = useInView();
  const initials = person.name.split(' ').map(n => n[0]).join('');

  return (
    <article
      ref={ref}
      className={`person-item person-item--${size} ${visible ? 'person-item--visible' : ''}`}
    >
      <Link to={`/people`} className="person-item__link" aria-label={`View profile of ${person.name}`}>
        <div className="person-item__image-wrap">
          {person.image ? (
            <img
              src={person.image}
              alt={person.name}
              className="person-item__img"
              loading="lazy"
            />
          ) : (
            <div className="person-item__placeholder">
              <span className="person-item__initials">{initials}</span>
            </div>
          )}
        </div>
        <div className="person-item__info">
          <h3 className="person-item__name">{person.name}</h3>
          {person.role && (
            <span className="person-item__role">{person.role}</span>
          )}
          <span className="person-item__view">
            View Profile <span className="person-item__arrow">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
