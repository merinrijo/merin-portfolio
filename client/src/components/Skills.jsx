import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import skillCategories from '../data/skills.js';
import { IconByName } from './Icons.jsx';

function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <SectionHeading
          number="02"
          title="Skills"
          subtitle="Technologies I use regularly, grouped by where they fit in the stack."
        />

        <div className="skills-grid reveal" ref={revealRef}>
          {skillCategories.map((group) => (
            <div className="skill-category" key={group.category}>
              <h3>
                <IconByName name={group.icon} className="skill-category-icon" />
                {group.category}
              </h3>
              <div className="skill-badges">
                {group.items.map((skill) => (
                  <span className="skill-badge" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
