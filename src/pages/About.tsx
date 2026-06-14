import { motion } from 'framer-motion';
import './About.css';

const techStack = [
  { name: 'Node.js', desc: 'Server runtime' },
  { name: 'Express', desc: 'REST API framework' },
  { name: 'TypeScript', desc: 'Type-safe code' },
  { name: 'MySQL', desc: 'Relational database' },
  { name: 'React', desc: 'UI library' },
  { name: 'Vite', desc: 'Frontend build tool' },
  { name: 'Framer Motion', desc: 'Animations' },
  { name: 'Docker', desc: 'Containerization' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.1 },
  }),
};

export default function About() {
  return (
    <div className="about">
      <div className="about-hero">
        <motion.div
          className="about-badge"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="about-badge-dot" />
          <span>About the Project</span>
        </motion.div>

        <motion.h1
          className="about-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Built for <span className="about-accent">High-Tech</span> Teams
        </motion.h1>

        <motion.p
          className="about-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          MeetingHub is a full-stack meeting management system designed to help development
          teams at high-tech companies schedule, track, and manage their meetings efficiently.
        </motion.p>
      </div>

      <div className="about-grid">
        <motion.div className="about-card" custom={0} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
          <h2>The Developer</h2>
          <p>
            Hi! my name is Jonathan segev. Im a full-stack developer passionate about building clean, scalable web applications. This project showcases end-to-end development — from database design to a polished React UI.
          </p>
        </motion.div>

        <motion.div className="about-card" custom={1} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
            </svg>
          </div>
          <h2>How It Was Built</h2>
          <p>
            The backend is a Node.js + Express RESTful API written in TypeScript,
            exposing full CRUD operations for teams and meetings.
          </p>
          <p>
            The frontend is a React + Vite single-page app with React Router, animated
            with Framer Motion, and styled with pure CSS following a minimal design system.
          </p>
        </motion.div>

        <motion.div className="about-card" custom={2} initial="hidden" animate="visible" variants={fadeUp}>
          <div className="about-card-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
            </svg>
          </div>
          <h2>Database Design</h2>
          <p>
            MySQL powers the data layer with two related tables:
            <strong> development_teams</strong> and <strong>meetings</strong>,
            connected via a foreign key relationship.
          </p>
          <p>
            Docker Compose runs both MySQL and phpMyAdmin in containers for easy
            local development.
          </p>
        </motion.div>
      </div>

      <div className="about-tech">
        <motion.h2
          className="about-tech-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Tech Stack
        </motion.h2>
        <div className="about-tech-grid">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="about-tech-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i }}
              whileHover={{ y: -4 }}
            >
              <div className="about-tech-line" />
              <div className="about-tech-name">{tech.name}</div>
              <div className="about-tech-desc">{tech.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
