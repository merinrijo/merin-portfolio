import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import projects from '../data/projects.js';
import { GitHubIcon, ExternalLinkIcon } from './Icons.jsx';

function Projects() {
  const revealRef = useReveal();

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          number="03"
          title="Projects"
          subtitle="A few things I've built recently. Each one links to its source and, where available, a live demo."
        />

        <div className="projects-grid reveal" ref={revealRef}>
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <img
                src={project.image}
                alt={`Screenshot preview of the ${project.name} project`}
                className="project-image"
                loading="lazy"
              />
              <div className="project-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <GitHubIcon width="16" height="16" /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLinkIcon /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
