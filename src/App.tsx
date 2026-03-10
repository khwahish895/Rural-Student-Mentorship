import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Scene from './components/Scene';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MentorDiscovery from './pages/MentorDiscovery';
import Dashboard from './pages/Dashboard';

// Placeholder components for other pages to keep the code concise but functional
const Placeholder = ({ title }: { title: string }) => (
  <div className="max-w-7xl mx-auto px-4 pt-32 pb-32 min-h-screen flex flex-col items-center justify-center text-center">
    <h1 className="text-6xl font-display font-bold mb-8">{title}</h1>
    <p className="text-white/60 text-xl max-w-2xl">This futuristic 3D panel is currently under construction. Stay tuned for immersive updates!</p>
    <div className="mt-12 w-64 h-64 relative">
      <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="relative w-full h-full border-2 border-dashed border-cyan-500/30 rounded-full animate-spin-slow flex items-center justify-center">
        <div className="w-4 h-4 bg-cyan-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,1)]" />
      </div>
    </div>
  </div>
);

export default function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      <Scene />
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/mentors" element={<MentorDiscovery />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/sessions" element={<Placeholder title="Career Guidance Sessions" />} />
            <Route path="/resources" element={<Placeholder title="Scholarship Resources" />} />
            <Route path="/events" element={<Placeholder title="Webinars & Events" />} />
            <Route path="/community" element={<Placeholder title="Community Discussion" />} />
            <Route path="/impact" element={<Placeholder title="Platform Impact" />} />
            <Route path="/join" element={<Placeholder title="Join the Platform" />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      
      {/* Custom Cursor Glow */}
      <CursorGlow />
    </div>
  );
}

function CursorGlow() {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.05), transparent 80%)`
      }}
    />
  );
}
