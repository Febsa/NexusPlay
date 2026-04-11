"use client";
import { motion } from "framer-motion";
import { Play, Plus } from "lucide-react";
import { mockData } from "../../lib/mockData";

export default function HeroBanner() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
      className="relative h-[350px] md:h-[450px] rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-nexus-cyan/10"
    >
      <img 
        src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop" 
        alt="Hero" 
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-nexus-base via-nexus-base/80 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-nexus-base via-transparent to-transparent"></div>
      
      <div className="absolute top-6 left-6 md:left-10 flex items-center gap-3">
        <span className="bg-nexus-card/80 border border-nexus-cyan/30 text-nexus-cyan backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
          40XP Boost
        </span>
        <div className="hidden sm:flex -space-x-2">
          <img src={mockData.friends[0]} className="w-7 h-7 rounded-full border-2 border-nexus-base" />
          <img src={mockData.friends[1]} className="w-7 h-7 rounded-full border-2 border-nexus-base" />
        </div>
        <span className="text-xs text-slate-300 hidden sm:block font-medium">+5 friends watching</span>
      </div>

      <div className="absolute bottom-8 left-6 md:left-10 md:bottom-12">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-3 tracking-tight">Bladerunner 2049</h1>
        <p className="text-nexus-cyan text-sm font-bold mb-6 flex items-center gap-3">
          <span className="bg-nexus-cyan/10 px-2 py-1 rounded text-xs">Sci-Fi</span>
          98% Match
        </p>
        <div className="flex gap-4">
          <button className="bg-white text-black hover:bg-gray-200 px-6 md:px-8 py-3 rounded-2xl font-bold transition flex items-center gap-2">
            <Play size={20} fill="currentColor" /> Watch Now
          </button>
          <button className="bg-nexus-card/80 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white w-12 h-12 flex justify-center items-center rounded-2xl transition">
            <Plus size={24} />
          </button>
        </div>
      </div>
    </motion.section>
  );
}