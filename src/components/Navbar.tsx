import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Navbar.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/meetings', label: 'Meetings' },
  { to: '/add-meeting', label: 'Add Meeting' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <div className="navbar-logo-icon" />
          <span>MeetingHub</span>
        </Link>

        <div className="navbar-links">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div className="navbar-indicator" layoutId="nav-dot" />
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
