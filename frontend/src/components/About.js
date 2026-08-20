import React from 'react';
import { motion } from 'framer-motion';
import '../styles/about.css';
import { Typewriter } from 'react-simple-typewriter';
import pic from "../assets/pic.jpeg";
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
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const roles = [
  "Full Stack Developer",
  "Problem Solver",
  "Tech Enthusiast",
  "MERN Stack",
];

function About() {
  const innerCards = [
    {
      title: "Education",
      content: (
        <>
          <div className="education-entry">
            <h4>Pursuing B.Tech in CSE</h4>
            <p>DBATU, Deogiri Institute of Engineering and Management Studies<br /><em>(2022 – 2026)</em> – CGPA 8.25</p>
          </div>
          <div className="education-entry">
            <h4>HSC – Class 12</h4>
            <p>Deogiri College <em>(2020 – 2022)</em> – 85.5%</p>
          </div>
          <div className="education-entry">
            <h4>CBSE – Class 10</h4>
            <p>Deogiri Global Academy <em>(2019 – 2020)</em> – 91.8%</p>
          </div>
         
        </>
      ),
    },
    {
      title: "My Design Philosophy",
      content: (
        <>
          <p className="head">
            I believe great design isn't just about how things look — it's about how they <strong>work</strong>.
            My approach focuses on <strong>clarity</strong>, <strong>consistency</strong>, and <strong>context</strong>,
            ensuring every interaction feels natural and purposeful.
          </p>
          <p className="head" style={{ marginTop: '10px' }}>
            I aim to build interfaces that are <strong>accessible</strong> and <strong>user-first</strong> —
            where clean code and thoughtful UX go hand in hand.
          </p>
        </>
      ),
    },
    {
      title: "My Hobbies",
      content: (
        <ul>
          <li>✏️ Sketching — (Pencil Art)</li>
          <li>💻 Coding — building and experimenting</li>
          <li>🔭 Exploring new tech &amp; tools</li>
          <li>🎵 Listening to music</li>
        </ul>
      ),
    },
    {
      title: "Currently Learning",
      content: (
        <ul>
          <li><strong>Gen-AI &amp; LLMs</strong> — prompt engineering and AI API integration.</li>
          <li><strong>Cloud Platforms</strong> — AWS and Google Cloud fundamentals.</li>
          <li><strong>TypeScript</strong> — type-safe code across frontend and backend.</li>
          <li><strong>System Design</strong> — scalable architecture and DB optimisation.</li>
        </ul>
      ),
    },
  ];

  return (
    <motion.section
      className="about-section"
      id="about"
      style={{ scrollMarginTop: '72px' }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="about-container">

        {/* ── Hero card ─────────────────────────────────────────────────── */}
        <motion.div className="about-card" variants={cardVariants}>
          <div className="about-content">
            <Typing text="About Me" />

            <motion.div
              className="typing-header"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <h2 className="typing-name">
                <Typewriter
                  words={["Hi, I am Ankita Sonawane"]}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </h2>
            </motion.div>

            <div className="role-tags">
              {roles.map((role) => (
                <span key={role} className="role-tag">{role}</span>
              ))}
            </div>

            <p className="para">
              I'm a <strong>Full Stack Developer</strong> with hands-on experience in
              building dynamic web applications using the <strong>MERN stack</strong>.
            </p>
            <p className="para">
              I've developed projects including <em>NGO platforms</em> and{" "}
              <em>educational portals</em> that solve real-world problems. I also
              completed an internship at <strong>IP Supershoppee Pvt. Ltd.</strong>,
              working on real-time CRM and affiliate systems.
            </p>
            <p className="para">
              I enjoy both front-end and back-end development, combining{" "}
              <strong>clean code</strong> with a <strong>user-first</strong> mindset.
            </p>
            <p className="para">
              I'm also passionate about <strong>learning new technologies</strong> and
              building meaningful digital experiences.
            </p>

            <a
              href="/pdf/Resume.pdf"
              download
              className="resume-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              📄 Download Resume
            </a>
          </div>

          <div className="about-image">
            <img src={pic} alt="Ankita Sonawane" className="profile-img" />
          </div>
        </motion.div>

        {/* ── Inner cards ───────────────────────────────────────────────── */}
        <motion.div className="inner-cards" variants={containerVariants}>
          {innerCards.map((card, index) => (
            <motion.div
              key={index}
              className="about-card1"
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3>{card.title}</h3>
              {card.content}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
}

export default About;
