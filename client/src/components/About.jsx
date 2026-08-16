import useReveal from '../hooks/useReveal.js';
import SectionHeading from './SectionHeading.jsx';
import personalInfo from '../data/personalInfo.js';

function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          number="01"
          title="About"
          subtitle="A quick introduction to who I am and what I'm working toward."
        />

        <div className="about-grid reveal" ref={revealRef}>
          <div className="about-text">
            <p>
              I'm a <strong>Full Stack Developer</strong> with a Master of Computer Applications
              (MCA) background, interested in creating responsive and user-friendly web
              applications. I enjoy working across the stack — from building interfaces in{' '}
              <strong>React</strong> to designing APIs with <strong>Node.js and Express</strong>{' '}
              and modeling data in <strong>MongoDB</strong>.
            </p>
            <p>
              My interest in software development started with solving small programming
              problems, and it grew into a genuine curiosity for how full applications are
              designed, built, and shipped. I like breaking a big feature into clear, testable
              pieces, and I care about writing code that the next person (often future me) can
              actually read.
            </p>
            <p>
              My goal is to grow as a full-stack engineer on a team that ships real products,
              while continuing to sharpen both my frontend craft and backend fundamentals.
            </p>

            <div className="about-actions">
              <a href={personalInfo.resumeUrl} className="btn btn-primary" download>
                Download Resume
              </a>
            </div>
          </div>

          <div className="about-facts" aria-label="Quick facts">
            <div className="about-fact">
              <span className="about-fact-label">role</span>
              <span className="about-fact-value">{personalInfo.role}</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-label">education</span>
              <span className="about-fact-value">MCA, BCA</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-label">focus</span>
              <span className="about-fact-value">MERN Stack</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-label">location</span>
              <span className="about-fact-value">{personalInfo.location}</span>
            </div>
            <div className="about-fact">
              <span className="about-fact-label">status</span>
              <span className="about-fact-value">Open to opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
