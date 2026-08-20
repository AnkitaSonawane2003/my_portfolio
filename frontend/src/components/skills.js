import React from 'react';
import { motion } from 'framer-motion';
import '../styles/skills.css';
import Typing from './Typing'; 

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function Skills() {
  const skillCards = [
    {
      title: 'Programming Languages',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Java', 'C', 'Python', 'PHP'],
    },
    {
      title: 'Frameworks & Libraries',
      items: ['React.js', 'Node.js', 'Express.js', 'Bootstrap'],
    },
    {
      title: 'Databases',
      items: ['MongoDB', 'MySQL'],
    },
    {
      title: 'Tools & Platforms',
      items: ['GitHub', 'AWS', 'Google Cloud'],
    },
    {
      title: 'Core Concepts',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (OOP)',
        'Database Management Systems (DBMS)',
      ],
    },
    {
      title: 'Soft Skills',
      items: [
        'Verbal Communication',
        'Written Communication',
        'Problem Solving',
        'Teamwork',
        'Time Management',
        'Collaboration',
        'Leadership',
      ],
    },
  ];

  return (
    <motion.section
      className="skills-section"
      id="skills"
      style={{ scrollMarginTop: '72px' }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="skills-container">
        <motion.div className="skills-card" variants={cardVariants}>
          <div className="skills-content">
            <Typing text="My Skills"/>
            <p className="skills-para">
              I have developed a skill set across various programming languages,
              frameworks, and tools that enable me to build efficient and scalable web 
              applications. My technical expertise, combined with problem-solving abilities and a
              continuous learning mindset, allows me to tackle diverse challenges effectively.
            </p>
          </div>
        </motion.div>
        <motion.div className="skills-grid" variants={containerVariants}>
          {skillCards.map((card, index) => (
            <motion.div
              key={index}
              className="skills-card1"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <h2>{card.title}</h2>
              <ul>
                {card.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Skills;