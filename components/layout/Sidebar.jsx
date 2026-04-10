import { Compass, Heart, Calendar, Users, Tv, Settings, LogOut, Award, PlaySquare } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-[#070B14] border-r border-cyan-900/30 flex flex-col justify-between p-6 overflow-y-auto no-scrollbar z-50 shadow-[4px_0_24px_rgba(6,182,212,0.05)]">
      <div>
        {/* Logo NexusPlay */}
        <h1 className="text-white text-3xl font-extrabold tracking-widest mb-10 flex items-center gap-2">
          <PlaySquare className="text-cyan-500" size={28} />
          NEXUS<span className="text-cyan-500">PLAY</span>
        </h1>

        <div className="space-y-8">
          {/* Menu */}
          <div>
            <p className="text-xs text-slate-500 mb-4 font-semibold uppercase tracking-wider">Menu</p>
            <nav className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white font-medium cursor-pointer bg-cyan-500/10 p-2 -ml-2 rounded-xl border border-cyan-500/20">
                <div className="text-cyan-400"><Compass size={18} /></div>
                Browse
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-cyan-400 transition cursor-pointer px-0.5">
                <Heart size={18} /> Watchlist
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-cyan-400 transition cursor-pointer px-0.5">
                <Calendar size={18} /> Coming soon
              </div>
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs text-slate-500 mb-4 font-semibold uppercase tracking-wider">Social</p>
            <nav className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-slate-400 hover:text-indigo-400 transition cursor-pointer px-0.5">
                <Users size={18} /> Friends
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-indigo-400 transition cursor-pointer px-0.5">
                <Tv size={18} /> Parties
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Gamification Card - Nexus Style */}
      <div className="bg-gradient-to-br from-[#121A2F] to-[#0B0F19] rounded-2xl p-4 mt-8 flex flex-col items-center text-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
        <div className="bg-indigo-500/20 p-3 rounded-xl mb-3">
          <Award size={24} className="text-indigo-400" />
        </div>
        <h4 className="text-white font-semibold text-sm">Cinephile Elite</h4>
        <p className="text-xs text-slate-400 mb-4">4/6h viewing time</p>
        <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-medium transition shadow-md shadow-indigo-600/20">
          View challenges
        </button>
      </div>
    </aside>
  );
}