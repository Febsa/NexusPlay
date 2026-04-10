"use client";

import { motion } from "framer-motion";
import { Search, Bell, MessageSquare, ChevronLeft, ChevronRight, Play, Plus } from "lucide-react";
import { mockData } from "../lib/mockData";

export default function Home() {
  return (
    <div className="w-full px-6 md:px-10 py-6 pb-12">
      
      {/* 1. TOPBAR - Responsive & Lebar Penuh */}
      <header className="flex flex-col-reverse md:flex-row md:justify-between md:items-center mb-10 gap-4 sticky top-0 bg-[#0B0F19]/90 backdrop-blur-xl py-4 z-30 -mx-6 px-6 md:-mx-10 md:px-10 border-b border-white/5">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="hidden md:flex gap-2 text-slate-500">
            <ChevronLeft className="cursor-pointer hover:text-cyan-400 transition" />
            <ChevronRight className="cursor-pointer hover:text-cyan-400 transition" />
          </div>
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search movies, parties..." 
              className="bg-[#121A2F] border border-cyan-900/30 rounded-2xl py-2.5 pl-12 pr-4 w-full md:w-80 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
          <div className="flex gap-5">
            <div className="relative cursor-pointer group">
              <Bell size={22} className="text-slate-400 group-hover:text-cyan-400 transition" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border-2 border-[#0B0F19]"></div>
            </div>
            <div className="relative cursor-pointer group">
              <MessageSquare size={22} className="text-slate-400 group-hover:text-cyan-400 transition" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-500 rounded-full border-2 border-[#0B0F19]"></div>
            </div>
          </div>
          <div className="flex items-center gap-3 pl-4 border-l border-white/10 cursor-pointer">
            <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="w-10 h-10 rounded-xl border border-cyan-500/50" />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-white">Febsa R.</p>
              <p className="text-xs text-cyan-400 font-medium">Level 42</p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. HERO BANNER - Animasi Framer Motion */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative h-[300px] md:h-[420px] rounded-[2rem] overflow-hidden mb-12 shadow-2xl shadow-cyan-900/20"
      >
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent"></div>
        
        <div className="absolute top-6 left-6 md:left-10 flex items-center gap-3">
          <span className="bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
            40XP
          </span>
          <div className="hidden sm:flex -space-x-2">
            <img src={mockData.friends[0]} className="w-6 h-6 rounded-full border border-slate-900" />
            <img src={mockData.friends[1]} className="w-6 h-6 rounded-full border border-slate-900" />
          </div>
          <span className="text-xs text-slate-300 hidden sm:block">+5 friends are watching</span>
        </div>

        <div className="absolute bottom-8 left-6 md:left-10 md:bottom-12">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-3 tracking-tight"
          >
            Bladerunner 2049
          </motion.h1>
          <p className="text-cyan-400 text-sm font-semibold mb-6 flex items-center gap-2">
            <span className="bg-cyan-500/20 px-2 py-0.5 rounded text-xs">Sci-Fi</span>
            98% Match
          </p>
          <div className="flex gap-4">
            <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 md:px-8 py-3 rounded-2xl font-semibold transition flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              <Play size={20} fill="currentColor" /> Watch Now
            </button>
            <button className="bg-[#121A2F]/80 hover:bg-[#1A233A] border border-white/10 backdrop-blur-md text-white w-12 h-12 flex justify-center items-center rounded-2xl transition">
              <Plus size={24} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* 3. PARTIES SECTION - Grid Responsif */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-white">Active Parties</h2>
          <span className="text-sm text-cyan-500 cursor-pointer hover:underline">View All</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {mockData.parties.map((party, index) => (
            <motion.div 
              key={party.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-[#121A2F] border border-white/5 p-5 rounded-3xl hover:border-cyan-500/50 hover:bg-[#16203A] transition-all cursor-pointer group shadow-lg"
            >
              <div className="flex justify-between items-start mb-6">
                <img src={party.image} className="w-14 h-14 rounded-2xl object-cover shadow-md" />
                <div className="flex -space-x-2">
                  <img src={mockData.friends[2]} className="w-7 h-7 rounded-full border-2 border-[#121A2F]" />
                  <img src={mockData.friends[3]} className="w-7 h-7 rounded-full border-2 border-[#121A2F]" />
                </div>
              </div>
              <h3 className="font-bold text-base text-white mb-1 group-hover:text-cyan-400 transition">{party.title}</h3>
              <p className="text-sm text-slate-500">{party.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. CONTINUE WATCHING - Grid Responsif */}
      <section>
        <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Continue watching</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {mockData.continueWatching.map((movie, index) => (
            <motion.div 
              key={movie.id} 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="relative bg-[#121A2F] rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-indigo-500/50 transition-all"
            >
              <div className="absolute top-3 left-3 z-10 bg-[#0B0F19]/80 border border-indigo-500/30 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-400">
                {movie.xp}
              </div>
              <img src={movie.image} className="w-full h-40 object-cover group-hover:scale-110 transition duration-700 ease-in-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent"></div>
              <div className="absolute bottom-0 w-full p-4">
                <h3 className="font-semibold text-sm text-white mb-3">{movie.title}</h3>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full relative" style={{ width: movie.progress }}>
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}