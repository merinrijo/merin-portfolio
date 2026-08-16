import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import achievements from '../data/achievements.js';
import { IconByName } from './Icons.jsx';

function Achievements() {
  const revealRef = useReveal();

  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHeading
          number="05"
          title="Achievements"
          subtitle="Competitions and recognitions along the way."
        />

        <div className="achievements-grid reveal" ref={revealRef}>
          {achievements.map((item) => (
            <div className="achievement-card" key={item.id}>
              <span className="achievement-icon">
                <IconByName name={item.icon} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
