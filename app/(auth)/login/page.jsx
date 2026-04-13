"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { PlaySquare, Mail, Lock, ArrowRight } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@nexusplay.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "demo@nexusplay.com" && password === "admin123") {
      router.push("/home");
    } else {
      setError("Invalid credentials. Please use the demo account.");
    }
  };

  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#070B14]">
      
      {/* Background Cinematic */}
      <img 
        src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2000&auto=format&fit=crop" 
        alt="Cinema Background" 
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19]/95 via-[#0B0F19]/80 to-[#070B14]/95"></div>

      {/* Login Card (Ditambahkan mb-12 & max-h-[80vh] agar memberi ruang bernapas untuk footer) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-[92%] sm:w-[85%] max-w-5xl bg-[#121A2F]/70 backdrop-blur-2xl border border-white/10 rounded-3xl md:rounded-[2rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row mb-16 sm:mb-20 max-h-[75vh] sm:max-h-[80vh] overflow-y-auto no-scrollbar"
      >
        {/* Left Side: Info & Branding */}
        <div className="w-full lg:w-1/2 p-8 sm:p-10 lg:p-14 flex flex-col justify-center bg-gradient-to-br from-[#06b6d4]/10 to-transparent lg:border-r border-white/5">
          <div className="flex items-center gap-2 mb-6 lg:mb-8">
            <PlaySquare className="text-[#06b6d4]" size={32} />
            <h1 className="text-white text-3xl md:text-4xl font-extrabold tracking-widest">
              NEXUS<span className="text-[#06b6d4]">PLAY</span>
            </h1>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
            Dive into an immersive <span className="text-[#06b6d4]">social cinema</span> experience.
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 lg:mb-8">
            More than just streaming. Watch your favorite movies together, chat in real-time, build your cinematic library, and level up your cinephile journey. Join the community today.
          </p>
          
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-semibold text-slate-300">
            <span className="bg-[#06b6d4]/20 px-3 py-1.5 rounded-lg text-[#06b6d4]">HD Streaming</span>
            <span className="bg-[#6366f1]/20 px-3 py-1.5 rounded-lg text-[#6366f1]">Watch Parties</span>
            <span className="bg-white/10 px-3 py-1.5 rounded-lg hidden sm:inline-block">Social Connect</span>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-10 lg:p-14 flex flex-col justify-center bg-[#070B14]/60">
          <div className="mb-6 lg:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Welcome back</h3>
            <p className="text-xs sm:text-sm text-slate-400">Please enter your details to sign in.</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl text-xs sm:text-sm mb-6">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 lg:space-y-5">
            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0B0F19] border border-white/10 rounded-xl py-3 pl-10 sm:pl-12 pr-4 text-white text-xs sm:text-sm focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0B0F19] border border-white/10 rounded-xl py-3 pl-10 sm:pl-12 pr-4 text-white text-xs sm:text-sm focus:outline-none focus:border-[#06b6d4] focus:ring-1 focus:ring-[#06b6d4] transition"
                  placeholder="Enter your password"
                />
              </div>
              <div className="flex justify-end mt-2">
                <a href="#" className="text-[10px] sm:text-xs text-[#06b6d4] hover:text-white transition">Forgot Password?</a>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#06b6d4] hover:bg-cyan-400 text-[#070B14] font-bold py-3 sm:py-3.5 rounded-xl transition flex justify-center items-center gap-2 mt-4 lg:mt-6 shadow-[0_0_15px_rgba(6,182,212,0.3)] text-sm"
            >
              Sign In <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-center text-xs sm:text-sm text-slate-400 mt-6 lg:mt-8">
            Don't have an account? <a href="#" className="text-white font-semibold hover:text-[#06b6d4] transition">Sign up</a>
          </p>
        </div>
      </motion.div>

      {/* Footer Disclaimer (Ditambahkan kotak kaca elegan dan z-index agar sangat menonjol) */}
      <div className="absolute bottom-4 sm:bottom-6 w-full text-center px-4 z-20">
        <div className="bg-[#070B14]/80 backdrop-blur-md border border-[#06b6d4]/30 inline-block px-4 py-2 sm:px-6 sm:py-2.5 rounded-2xl shadow-lg shadow-[#06b6d4]/10">
          <p className="text-[9px] sm:text-[11px] text-slate-300 font-medium max-w-4xl mx-auto leading-relaxed">
            <span className="text-[#06b6d4] font-bold tracking-wider">DISCLAIMER: </span> 
            NexusPlay is a platform that aggregates content for demonstration purposes. All movies, shows, and related metadata are provided by third-party APIs and external websites. We do not host, upload, or own any video content displayed on this platform.
          </p>
        </div>
      </div>

    </div>
  );
}