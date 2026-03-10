import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, Compass, Users, Calendar, BookOpen, LayoutDashboard, MessageSquare, BarChart3, Mail } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { name: 'Home', path: '/', icon: GraduationCap },
  { name: 'Mentors', path: '/mentors', icon: Compass },
  { name: 'Sessions', path: '/sessions', icon: Calendar },
  { name: 'Resources', path: '/resources', icon: BookOpen },
  { name: 'Events', path: '/events', icon: Users },
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Community', path: '/community', icon: MessageSquare },
  { name: 'Impact', path: '/impact', icon: BarChart3 },
  { name: 'Join', path: '/join', icon: Mail },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-morphism px-4 py-3 rounded-full flex items-center gap-2 border border-white/10 shadow-2xl"
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative p-3 rounded-full transition-colors group",
                  isActive ? "text-cyan-400 bg-cyan-400/10" : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon size={20} />
                
                {/* Tooltip */}
                <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-black/80 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10">
                  {item.name}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </nav>
  );
}
