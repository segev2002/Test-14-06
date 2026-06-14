import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Home.css';


export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">

      <div className="home-content">
        {/* Badge */}
        <motion.div
          className="home-badge"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.span
            className="home-badge-dot"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span>Meeting Management Platform</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="home-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Manage Your <span className="home-accent">Team</span> Meetings
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          className="home-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Efficient scheduling for high-tech development teams
        </motion.h2>

        {/* Description */}
        <motion.p
          className="home-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Streamline your development team's meeting management. Schedule, track, and organize
          all your team meetings in one elegant platform built for modern high-tech companies.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="home-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(0,255,163,0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/meetings')}
          >
            View Meetings
          </motion.button>
          <motion.button
            className="btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/add-meeting')}
          >
            Schedule Meeting
          </motion.button>
        </motion.div>

      </div>

    </section>
  );
}
