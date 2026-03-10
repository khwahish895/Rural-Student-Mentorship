import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, MapPin, Globe } from 'lucide-react';
import Card3D from '@/src/components/Card3D';

const mentors = [
  { id: 1, name: "Arjun Mehta", role: "Software Architect", expertise: "Cloud Computing", exp: "12 years", rating: 4.9, location: "Bangalore", lang: "Hindi, English", image: "https://picsum.photos/seed/arjun/400/400" },
  { id: 2, name: "Priya Sharma", role: "Data Scientist", expertise: "Machine Learning", exp: "8 years", rating: 4.8, location: "Mumbai", lang: "Marathi, English", image: "https://picsum.photos/seed/priya/400/400" },
  { id: 3, name: "David Wilson", role: "UX Director", expertise: "Product Design", exp: "15 years", rating: 5.0, location: "San Francisco", lang: "English", image: "https://picsum.photos/seed/david/400/400" },
  { id: 4, name: "Anjali Rao", role: "Civil Engineer", expertise: "Infrastructure", exp: "10 years", rating: 4.7, location: "Hyderabad", lang: "Telugu, English", image: "https://picsum.photos/seed/anjali/400/400" },
  { id: 5, name: "Kenji Tanaka", role: "Robotics Engineer", expertise: "Automation", exp: "7 years", rating: 4.9, location: "Tokyo", lang: "Japanese, English", image: "https://picsum.photos/seed/kenji/400/400" },
  { id: 6, name: "Sofia Rossi", role: "Marketing Lead", expertise: "Brand Strategy", exp: "9 years", rating: 4.6, location: "Milan", lang: "Italian, English", image: "https://picsum.photos/seed/sofia/400/400" },
];

export default function MentorDiscovery() {
  const [search, setSearch] = useState("");

  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-display font-bold mb-6">Discover Mentors</h1>
        <p className="text-white/60 text-lg max-w-2xl">Find the perfect guide for your career journey. Filter by expertise, language, and more.</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap gap-4 mb-12">
        <div className="flex-1 min-w-[300px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
          <input 
            type="text" 
            placeholder="Search by name, role, or expertise..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-cyan-500/50 focus:outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 hover:bg-white/10 transition-all">
          <Filter size={20} /> Filters
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.expertise.toLowerCase().includes(search.toLowerCase())).map((mentor) => (
          <Card3D key={mentor.id}>
            <div className="flex flex-col h-full">
              <div className="flex items-start justify-between mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-white/10">
                  <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex items-center gap-1 text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-lg text-sm font-bold">
                  <Star size={14} fill="currentColor" /> {mentor.rating}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-1">{mentor.name}</h3>
              <p className="text-cyan-400 text-sm font-medium mb-4">{mentor.role}</p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <Globe size={14} /> <span>{mentor.expertise} • {mentor.exp}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <MapPin size={14} /> <span>{mentor.location}</span>
                </div>
                <div className="flex items-center gap-2 text-white/40 text-xs">
                  <span className="px-2 py-1 rounded bg-white/5 border border-white/10">{mentor.lang}</span>
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-white/10 flex gap-3">
                <button className="flex-1 py-3 rounded-xl bg-cyan-500 text-black font-bold text-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
                  Book Session
                </button>
                <button className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  Profile
                </button>
              </div>
            </div>
          </Card3D>
        ))}
      </div>
    </div>
  );
}
