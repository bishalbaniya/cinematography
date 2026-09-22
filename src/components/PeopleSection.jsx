import { siteData } from '../data/siteData';
import SectionHeading from './SectionHeading';
import PersonItem from './PersonItem';
import './PeopleSection.css';

export default function PeopleSection() {
  const people = siteData.people;

  return (
    <section className="people-section section" id="people" aria-label="The People Behind the Frame">
      <div className="container">
        <SectionHeading
          label="Team"
          title={['The People', 'Behind the Frame']}
        />

        <div className="people-section__grid">
          {/* Row 1: two people */}
          <div className="people-section__row people-section__row--offset">
            {people.slice(0, 2).map((person) => (
              <PersonItem key={person.id} person={person} />
            ))}
          </div>

          {/* Row 2: two people, shifted */}
          <div className="people-section__row people-section__row--shifted">
            {people.slice(2, 4).map((person) => (
              <PersonItem key={person.id} person={person} />
            ))}
          </div>

          {/* Row 3: one centered */}
          {people.length > 4 && (
            <div className="people-section__row people-section__row--center">
              {people.slice(4).map((person) => (
                <PersonItem key={person.id} person={person} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
