import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Calendar, BookOpen, MessageSquare, Bell, Settings, TrendingUp, Award, Clock, Star } from 'lucide-react';
import Card3D from '@/src/components/Card3D';

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-32">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">Welcome back, Rahul</h1>
          <p className="text-white/60">You have 2 upcoming sessions this week.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full" />
          </button>
          <div className="w-12 h-12 rounded-full border border-white/10 overflow-hidden">
            <img src="https://picsum.photos/seed/student/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Stats */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card3D className="bg-gradient-to-br from-cyan-500/10 to-transparent">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-xl bg-cyan-500/20 text-cyan-400">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Progress</span>
            </div>
            <h3 className="text-3xl font-bold mb-2">85%</h3>
            <p className="text-white/60 text-sm mb-6">Career readiness score</p>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              />
            </div>
          </Card3D>

          <Card3D className="bg-gradient-to-br from-purple-500/10 to-transparent">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
                <Award size={24} />
              </div>
              <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Achievements</span>
            </div>
            <h3 className="text-3xl font-bold mb-2">12</h3>
            <p className="text-white/60 text-sm mb-6">Badges earned this month</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Star size={14} className="text-purple-400" />
                </div>
              ))}
            </div>
          </Card3D>

          {/* Upcoming Sessions */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Clock size={24} className="text-cyan-400" /> Upcoming Sessions
            </h2>
            <div className="space-y-4">
              {[
                { mentor: "Dr. Sarah Chen", topic: "AI Career Paths", time: "Tomorrow, 4:00 PM", status: "Confirmed" },
                { mentor: "Marcus Thorne", topic: "System Design Basics", time: "Fri, 10:00 AM", status: "Pending" }
              ].map((session, i) => (
                <div key={i} className="glass-morphism p-6 rounded-2xl flex items-center justify-between group hover:border-white/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                      <img src={`https://picsum.photos/seed/${session.mentor}/100/100`} alt={session.mentor} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold">{session.mentor}</h4>
                      <p className="text-white/40 text-sm">{session.topic}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm mb-1">{session.time}</p>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${session.status === 'Confirmed' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                      {session.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <Card3D>
            <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Book Session", icon: Calendar, color: "text-cyan-400" },
                { label: "Resources", icon: BookOpen, color: "text-purple-400" },
                { label: "Community", icon: MessageSquare, color: "text-emerald-400" },
                { label: "Settings", icon: Settings, color: "text-white/60" }
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  <action.icon className={action.color} size={24} />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </Card3D>

          <Card3D className="bg-gradient-to-br from-emerald-500/10 to-transparent">
            <h3 className="text-xl font-bold mb-4">Scholarship Alert</h3>
            <p className="text-white/60 text-sm mb-6">3 new scholarships matching your profile were posted today.</p>
            <button className="w-full py-3 rounded-xl bg-emerald-500 text-black font-bold text-sm">
              View Scholarships
            </button>
          </Card3D>
        </div>
      </div>
    </div>
  );
}
