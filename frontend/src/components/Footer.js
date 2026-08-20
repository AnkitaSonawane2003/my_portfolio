import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import '../styles/footer.css';

const navLinks = [
  { label: 'About',          id: 'about' },
  { label: 'Internship',     id: 'internship' },
  { label: 'Skills',         id: 'skills' },
  { label: 'Projects',       id: 'projects' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',        id: 'contact' },
];

const handleScroll = (e, id) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">

      {/* Brand column */}
      <div className="footer-brand">
        <h3 className="footer-name">Ankita Sonawane</h3>
        <p className="footer-tagline">
          Full Stack Developer · MERN Stack · Problem Solver
        </p>
        <p className="footer-bio">
          Turning ideas into clean, functional web experiences.
        </p>
      </div>

      {/* Quick links */}
      <div className="footer-links-col">
        <h4>Quick Links</h4>
        <ul>
          {navLinks.map(({ label, id }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => handleScroll(e, id)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="footer-contact-col">
        <h4>Get In Touch</h4>
        <span className="footer-email">
          <FaEnvelope /> ankitasonawane006@gmail.com
        </span>
        <div className="footer-socials">
          <a
            href="https://www.linkedin.com/in/ankita-sonawane-456ab1325/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/AnkitaSonawane2003"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>

    </div>

    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} Ankita Sonawane · Maharashtra, India</p>
    </div>
  </footer>
);

export default Footer;
