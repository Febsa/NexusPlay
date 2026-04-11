import { Search, Bell, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4 sticky top-0 bg-nexus-base/90 backdrop-blur-xl py-4 z-30 border-b border-white/5">
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="hidden md:flex gap-2 text-slate-500">
          <ChevronLeft className="cursor-pointer hover:text-white transition" />
          <ChevronRight className="cursor-pointer hover:text-white transition" />
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search movies, series, or parties..." 
            className="bg-nexus-card border border-white/5 rounded-2xl py-3 pl-12 pr-4 w-full text-sm text-white focus:outline-none focus:border-nexus-cyan/50 focus:ring-1 focus:ring-nexus-cyan/50 transition"
          />
        </div>
      </div>
      <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
        <div className="flex gap-5">
          <div className="relative cursor-pointer group">
            <Bell size={22} className="text-slate-400 group-hover:text-white transition" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-nexus-indigo rounded-full border-2 border-nexus-base"></div>
          </div>
          <div className="relative cursor-pointer group">
            <MessageSquare size={22} className="text-slate-400 group-hover:text-white transition" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-nexus-cyan rounded-full border-2 border-nexus-base"></div>
          </div>
        </div>
        <div className="flex items-center gap-3 pl-5 border-l border-white/10 cursor-pointer group">
          <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="w-10 h-10 rounded-xl border border-white/10 group-hover:border-nexus-cyan transition" />
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white group-hover:text-nexus-cyan transition">Febsa R.</p>
            <p className="text-xs text-slate-400">Level 42 Elite</p>
          </div>
        </div>
      </div>
    </header>
  );
}