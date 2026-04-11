import { Plus } from "lucide-react";
import { mockData } from "../../lib/mockData";

export default function RightSidebar() {
  return (
    <aside className="w-20 h-screen fixed right-0 top-0 bg-nexus-dark border-l border-white/5 flex flex-col items-center py-6 gap-6 z-40">
      <button className="w-10 h-10 bg-nexus-cyan rounded-full flex items-center justify-center hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30">
        <Plus size={20} className="text-nexus-base" strokeWidth={3} />
      </button>
      <div className="flex flex-col gap-5 overflow-y-auto no-scrollbar w-full items-center pb-6">
        {mockData.friends.map((friend, idx) => (
          <div key={idx} className="relative cursor-pointer hover:scale-110 transition duration-300">
            <img src={friend} alt="Friend" className="w-10 h-10 rounded-full border border-slate-700 object-cover" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-nexus-dark"></div>
          </div>
        ))}
      </div>
    </aside>
  );
}