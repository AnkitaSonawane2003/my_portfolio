import React from 'react';
import Typing from './Typing';
import { motion } from 'framer-motion';
import '../styles/project.css';
import pic1 from '../assets/scholar.png';
import pic2 from '../assets/NGO.png';
import pic3 from '../assets/device3.jpeg';
import pic4 from '../assets/prepquiz.png';
import pic5 from '../assets/spammessage.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function Projects() {
  const projectData = [
    {
      title: 'Placement Preparation Platform',
      description:
        'A MERN stack platform for campus placement prep with role-based modules for Students, Teachers, and Admins. Features aptitude tests, DSA practice, AI-generated questions, and real-time performance analytics.',
      highlights: [
        'Role-based access — Student, Teacher, Admin',
        'AI-based automatic question generation',
        'Mock tests with real-time performance analytics',
      ],
      tech: 'MongoDB, Express.js, React.js, Node.js',
      github: 'https://github.com/AnkitaSonawane2003/prepquiz',
      image: pic4,
    },
    {
      title: 'Scholar Archive',
      description:
        'An online resource hub for engineering students — curated study materials, organized syllabus, and a repository of past exam papers all in one place.',
      highlights: [
        'Curated library of textbooks and study materials',
        'Organized syllabus for easy academic navigation',
        'Repository of previous year question papers',
      ],
      tech: 'PHP, MySQL, HTML, CSS',
      github: 'https://github.com/AnkitaSonawane2003/Scholar_Archive',
      image: pic1,
      imgFit: 'cover',
    },
    {
      title: 'NGO Connector',
      description:
        'A platform that connects donors with NGOs, helping users discover organizations aligned with their causes through detailed profiles and secure authentication.',
      highlights: [
        'Detailed NGO listings with profiles and cause categories',
        'User authentication for personalized experience',
        'Responsive and mobile-friendly interface',
      ],
      tech: 'MongoDB, Express.js, React.js, Node.js',
      github: 'https://github.com/AnkitaSonawane2003/NGO',
      image: pic2,
      imgFit: 'cover',
    },
     {
      title: 'Spam Message Classification',
      description:
        'A Flutter mobile app that uses a Naive Bayes ML model to classify text messages as Spam or Not Spam, with swipe-to-label functionality to improve the dataset over time.',
      highlights: [
        'Real-time spam prediction via FastAPI backend',
        'Swipe to manually label messages for dataset improvement',
        'ML model built with scikit-learn and deployed on Render',
      ],
      tech: 'Flutter (Dart), Python, FastAPI, scikit-learn, Render',
      github: 'https://github.com/Kalyani-84/spam-snap',
      image: pic5,
    },
    {
      title: 'Women Safety Device',
      description:
        'A smart wearable that sends GPS location and SMS alerts, and initiates phone calls when a button is pressed during emergencies — powered by an ESP32 C3 and the A9G GPS & GSM module.',
      highlights: [
        'Real-time GPS tracking via A9G module',
        'Automated SMS alerts and emergency calls',
        'Programmed using Arduino IDE on ESP32 C3 (XIAO)',
      ],
      tech: 'C++ (Arduino IDE), ESP32, A9G GPS & GSM',
      github: '',
      image: pic3,
    },
  ];

  return (
    <motion.section
      className="projects-section"
      id="projects"
      style={{ scrollMarginTop: '72px' }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="projects-container">

        {/* Intro */}
        <motion.div className="projects-intro" variants={cardVariants}>
          <Typing text="My Projects" />
          <p className="projects-para">
            Here are some of the projects I've built to apply and strengthen my
            full stack development skills. Each project reflects my ability to
            solve real-world problems using technologies like React, Node.js,
            MongoDB, PHP, Flutter, and more.
          </p>
        </motion.div>

        <motion.div className="projects-grid" variants={containerVariants}>
          {projectData.map((proj, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {proj.image && (
                <img
                  src={proj.image}
                  alt={proj.title}
                  className={proj.imgFit === 'cover' ? 'project-img-cover' : 'project-img'}
                />
              )}

              <h2>{proj.title}</h2>
              <p className="project-desc">{proj.description}</p>

              <ul className="project-highlights">
                {proj.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <p className="project-tech">
                <strong>Tech Stack:</strong> {proj.tech}
              </p>

              {proj.github && (
                <a href={proj.github} target="_blank" rel="noopener noreferrer">
                  View on GitHub →
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}

export default Projects;
