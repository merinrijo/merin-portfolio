import { useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import personalInfo from '../data/personalInfo.js';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="container">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          {'<'}
          {personalInfo.name.split(' ')[0]}
          <span>/</span>
          {personalInfo.name.split(' ').slice(1).join(' ')}
          {'>'}
        </a>

        <nav className={`nav-links${isOpen ? ' open' : ''}`} aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <ThemeToggle />
          <button
            type="button"
            className={`nav-toggle${isOpen ? ' open' : ''}`}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
