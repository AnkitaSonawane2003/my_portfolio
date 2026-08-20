import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/internship.css';
import Typing from './Typing';
import { FaExternalLinkAlt, FaCode, FaDatabase, FaServer, FaTools, FaTimes } from 'react-icons/fa';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const techStack = [
  { category: 'Frontend', icon: <FaCode />, items: ['Vue.js', 'React.js', 'TypeScript', 'HTML', 'CSS'] },
  { category: 'Backend', icon: <FaServer />, items: ['Python', 'Frappe Framework', 'REST APIs'] },
  { category: 'Database', icon: <FaDatabase />, items: ['MySQL', 'MariaDB', 'SQL Queries'] },
  { category: 'Tools', icon: <FaTools />, items: ['VS Code', 'Postman', 'GitHub', 'Linux (WSL Ubuntu)', 'MariaDB Bench CLI'] },
];

const highlights = [
  {
    number: '01',
    title: 'Frontend Development',
    desc: 'Built responsive, interactive UIs using Vue.js and TypeScript — reusable components, form validations, and improved UX across modules.',
  },
  {
    number: '02',
    title: 'Affiliate System',
    desc: 'Contributed to features like order tracking, social account linking, and withdrawal request management in a live affiliate platform.',
  },
  {
    number: '03',
    title: 'CRM System',
    desc: 'Worked on call status management, data handling, and UI tasks within a customer relationship management system.',
  },
  {
    number: '04',
    title: 'Backend & APIs',
    desc: 'Implemented backend logic using Python and Frappe Framework — developed APIs and understood frontend-backend communication in real-time apps.',
  },
  {
    number: '05',
    title: 'Database Management',
    desc: 'Wrote SQL queries, managed records in MySQL and MariaDB, and maintained database consistency for project data.',
  },
  {
    number: '06',
    title: 'Professional Growth',
    desc: 'Worked in a Linux environment, used Git for version control, and gained exposure to industry-level code quality, time management, and team collaboration.',
  },
];

const certificates = [
  {
    label: 'Completion Certificate',
    desc: 'Issued by IP Supershoppee Pvt. Ltd. on successful completion of the internship.',
    href: 'https://drive.google.com/file/d/1eKohhCoZk4bCTETxut6d4cseh7tMLXV8/view?usp=drive_link'
  },
  {
    label: 'Experience Letter',
    desc: 'Official experience letter confirming the role of Junior Developer Intern.',
    href: 'https://drive.google.com/file/d/1jegOt2uHkX3HETd90p48IkMB2ZAmtLyI/view?usp=drive_link:'
  },
];

function Internship() {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  return (
    <motion.section
      className="intern-section"
      id="internship"
      style={{ scrollMarginTop: '72px' }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
    >
      <div className="intern-container">

        <motion.div className="intern-intro" variants={cardVariants}>
          <Typing text="Internship Experience" />
          <div className="intern-meta">
            <span className="intern-badge">Junior Developer Intern</span>
            <span className="intern-divider">·</span>
            <span className="intern-company">IP Supershoppee Private Limited (Ipshopy)</span>
          </div>
          <p className="intern-summary">
            During my internship, I worked with modern technologies used in real-time software
            development — gaining practical exposure to full-stack application architecture.
            I contributed to live projects (an <strong>Affiliate System</strong> and a{' '}
            <strong>CRM System</strong>), working alongside senior developers and gradually
            taking on independent responsibilities in frontend development, backend logic,
            database management, and testing.
          </p>
        </motion.div>

        <motion.div variants={cardVariants}>
          <h3 className="intern-section-title">Technologies Used</h3>
          <div className="intern-tech-grid">
            {techStack.map((group) => (
              <div className="intern-tech-card" key={group.category}>
                <div className="intern-tech-header">
                  <span className="intern-tech-icon">{group.icon}</span>
                  <h4>{group.category}</h4>
                </div>
                <div className="intern-tech-tags">
                  {group.items.map((item) => (
                    <span key={item} className="intern-tag">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={cardVariants}>
          <h3 className="intern-section-title">Key Highlights</h3>
          <div className="intern-highlights-grid">
            {highlights.map((h) => (
              <motion.div
                key={h.number}
                className="intern-highlight-card"
                variants={cardVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <span className="intern-highlight-num">{h.number}</span>
                <h4>{h.title}</h4>
                <p>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={cardVariants}>
          <h3 className="intern-section-title">Certificates</h3>
          <div className="intern-cert-row">
            {certificates.map((cert) => (
              <div className="intern-cert-card" key={cert.label}>
                <div className="intern-cert-icon">🎓</div>
                <div className="intern-cert-info">
                  <h4>{cert.label}</h4>
                  <p>{cert.desc}</p>
                </div>
                {cert.href ? (
                  <a
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="intern-cert-btn"
                  >
                    View <FaExternalLinkAlt />
                  </a>
                ) : (
                  <span className="intern-cert-soon">Coming soon</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {lightboxSrc && (
        <div className="intern-lightbox" onClick={() => setLightboxSrc(null)}>
          <button className="intern-lightbox-close" onClick={() => setLightboxSrc(null)}>
            <FaTimes />
          </button>
          <img src={lightboxSrc} alt="Certificate" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </motion.section>
  );
}

export default Internship;
