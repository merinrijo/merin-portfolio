import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import education from '../data/education.js';

function Education() {
  const revealRef = useReveal();

  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <SectionHeading number="04" title="Education" subtitle="My academic background." />

        <div className="timeline reveal" ref={revealRef}>
          {education.map((item) => (
            <div className="timeline-item" key={item.id}>
              <span className="timeline-year">{item.year}</span>
              <div>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
