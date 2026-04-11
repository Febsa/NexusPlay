import { Compass, Heart, Calendar, Users, Tv, Settings, LogOut, PlaySquare } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-nexus-dark border-r border-white/5 flex flex-col justify-between p-6 overflow-y-auto no-scrollbar z-40">
      <div>
        <h1 className="text-white text-3xl font-extrabold tracking-widest mb-10 flex items-center gap-2">
          <PlaySquare className="text-nexus-cyan" size={28} />
          NEXUS<span className="text-nexus-cyan">PLAY</span>
        </h1>
        <div className="space-y-8">
          <div>
            <p className="text-xs text-slate-500 mb-4 font-semibold uppercase tracking-wider">Menu</p>
            <nav className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-white font-medium cursor-pointer bg-nexus-cyan/10 p-2.5 -ml-2.5 rounded-xl border border-nexus-cyan/20 transition">
                <Compass size={18} className="text-nexus-cyan" /> Browse
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-white transition cursor-pointer">
                <Heart size={18} /> Watchlist
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-white transition cursor-pointer">
                <Calendar size={18} /> Coming soon
              </div>
            </nav>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-4 font-semibold uppercase tracking-wider">Social</p>
            <nav className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-slate-400 hover:text-white transition cursor-pointer">
                <Users size={18} /> Friends
              </div>
              <div className="flex items-center gap-4 text-slate-400 hover:text-white transition cursor-pointer">
                <Tv size={18} /> Parties
              </div>
            </nav>
          </div>
        </div>
      </div>
      <div>
        <nav className="flex flex-col gap-4">
          <div className="flex items-center gap-4 text-slate-400 hover:text-white transition cursor-pointer">
            <Settings size={18} /> Settings
          </div>
          <div className="flex items-center gap-4 text-slate-400 hover:text-red-400 transition cursor-pointer">
            <LogOut size={18} /> Log out
          </div>
        </nav>
      </div>
    </aside>
  );
}