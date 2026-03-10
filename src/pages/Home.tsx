import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Users, Award, Compass } from 'lucide-react';
import Card3D from '@/src/components/Card3D';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6 inline-block"
          >
            Empowering the Future of Rural Education
          </motion.span>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-tight">
            Empowering Rural Students with <span className="text-gradient">Mentorship</span>
          </h1>
          
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Connecting bright minds from rural communities with global professionals to bridge the gap in career guidance and opportunities.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/mentors">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(6, 182, 212, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full bg-cyan-500 text-black font-bold flex items-center gap-2 transition-all"
              >
                Find a Mentor <ArrowRight size={20} />
              </motion.button>
            </Link>
            <Link to="/join">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full border border-white/20 font-bold transition-all"
              >
                Become a Mentor
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-12 text-white/40">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">5k+</span>
            <span className="text-xs uppercase tracking-widest">Students</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">1.2k+</span>
            <span className="text-xs uppercase tracking-widest">Mentors</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">98%</span>
            <span className="text-xs uppercase tracking-widest">Success Rate</span>
          </div>
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Featured Mentors</h2>
            <p className="text-white/60">Learn from industry leaders who care about social impact.</p>
          </div>
          <Link to="/mentors" className="text-cyan-400 hover:underline flex items-center gap-2">
            View all mentors <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Dr. Sarah Chen", role: "AI Research Scientist", company: "Google", image: "https://picsum.photos/seed/sarah/400/400" },
            { name: "Marcus Thorne", role: "Senior Software Engineer", company: "Tesla", image: "https://picsum.photos/seed/marcus/400/400" },
            { name: "Elena Rodriguez", role: "Product Designer", company: "Apple", image: "https://picsum.photos/seed/elena/400/400" }
          ].map((mentor, i) => (
            <Card3D key={i} glowColor={i === 1 ? "rgba(168, 85, 247, 0.4)" : undefined}>
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-cyan-500/30 p-1">
                  <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-xl font-bold mb-1">{mentor.name}</h3>
                <p className="text-cyan-400 text-sm mb-4">{mentor.role}</p>
                <div className="flex items-center gap-2 text-white/40 text-xs mb-6">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">{mentor.company}</span>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-medium"
                >
                  View Profile
                </motion.button>
              </div>
            </Card3D>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-4xl font-display font-bold mb-16 text-center">How it Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Discover", desc: "Find mentors based on your career interests and background.", icon: Compass },
            { title: "Connect", desc: "Book 1-on-1 sessions and join group webinars.", icon: Users },
            { title: "Grow", desc: "Receive guidance, resources, and scholarship support.", icon: Award }
          ].map((step, i) => (
            <div key={i} className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:border-cyan-500/50 transition-colors">
                  <step.icon className="text-cyan-400" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
