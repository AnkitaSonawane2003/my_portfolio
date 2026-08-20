import React, { useState, useEffect } from 'react';
import '../styles/nav.css';
import img from '../assets/img.png';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const target = document.getElementById(targetId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'About',          id: 'about' },
    { label: 'Internship',     id: 'internship' },
    { label: 'Skills',         id: 'skills' },
    { label: 'Projects',       id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact',        id: 'contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="nav">
        <img src={img} alt="Logo" className="pics" />
        <h2>Ankita Sonawane</h2>
      </div>

      <ul className={`link ${isMenuOpen ? 'active' : ''}`}>
        {navLinks.map(({ label, id }) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(e) => handleNavClick(e, id)}>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <div
          className="hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
