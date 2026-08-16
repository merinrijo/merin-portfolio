import personalInfo from '../data/personalInfo.js';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-socials">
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
        <p>
          © {year} {personalInfo.name}.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
