import personalInfo from '../data/personalInfo.js';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span className="hero-cursor" aria-hidden="true" />
            whoami
          </span>

          <h1 className="hero-name">Hi, I'm {personalInfo.name}</h1>
          <p className="hero-role">{personalInfo.role}</p>
          <p className="hero-desc">{personalInfo.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <GitHubIcon />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <LinkedInIcon />
            </a>
            <a href={personalInfo.socials.email} aria-label="Send an email">
              <MailIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
