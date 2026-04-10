import { Plus } from "lucide-react";
import { mockData } from "../../lib/mockData";

export default function RightSidebar() {
  return (
    <aside className="w-20 h-screen fixed right-0 top-0 bg-[#070B14] border-l border-cyan-900/30 flex flex-col items-center py-6 gap-6 z-40">
      <button className="w-10 h-10 bg-cyan-600 rounded-full flex items-center justify-center hover:bg-cyan-500 transition shadow-lg shadow-cyan-600/40">
        <Plus size={20} className="text-white" />
      </button>
      
      {/* Tambahkan no-scrollbar di sini */}
      <div className="flex flex-col gap-4 overflow-y-auto no-scrollbar w-full items-center pb-6">
        {mockData.friends.map((friend, idx) => (
          <div key={idx} className="relative cursor-pointer hover:scale-110 transition duration-300">
            <img src={friend} alt="Friend" className="w-10 h-10 rounded-full border-2 border-slate-800" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-cyan-400 rounded-full border-2 border-[#070B14] shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
          </div>
        ))}
      </div>
    </aside>
  );
}