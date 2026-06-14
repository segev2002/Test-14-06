import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import About from './pages/About';
import Meetings from './pages/Meetings';
import AddMeeting from './pages/AddMeeting';
import EditMeeting from './pages/EditMeeting';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      {/* Global background — visible on all pages */}
      <div className="app-bg">
        <div className="app-bg-grid" />
        <motion.div
          className="app-bg-circle"
          animate={{ scale: [1, 1.08, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="app-bg-dot"
          animate={{ y: [0, -28, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="app-bg-square"
          animate={{ rotate: [45, 135, 45] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="app-bg-accent-top"
          initial={{ width: '0%' }}
          animate={{ width: '50%' }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <motion.div
          className="app-bg-accent-bottom"
          initial={{ width: '0%' }}
          animate={{ width: '40%' }}
          transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
        />
      </div>

      <Navbar />
      <BottomNav />
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/add-meeting" element={<AddMeeting />} />
          <Route path="/edit-meeting/:id" element={<EditMeeting />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
