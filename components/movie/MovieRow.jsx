"use client";
import { motion } from "framer-motion";

export default function MovieRow({ title, data, type }) {
  return (
    <section className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
        <span className="text-sm text-nexus-cyan font-medium cursor-pointer hover:text-white transition">View All</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {data.map((item, index) => (
          <motion.div 
            key={item.id} 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * index }}
            className="relative bg-nexus-card rounded-2xl overflow-hidden cursor-pointer group border border-white/5 hover:border-nexus-cyan/50 transition-all duration-300"
          >
            {/* Tampilan khusus "Parties" */}
            {type === 'party' && (
              <div className="p-5">
                <div className="flex justify-between items-start mb-6">
                  <img src={item.image} className="w-16 h-16 rounded-2xl object-cover shadow-lg" />
                  <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/150?img=12" className="w-8 h-8 rounded-full border-2 border-nexus-card" />
                    <img src="https://i.pravatar.cc/150?img=13" className="w-8 h-8 rounded-full border-2 border-nexus-card" />
                  </div>
                </div>
                <h3 className="font-bold text-base text-white mb-1 group-hover:text-nexus-cyan transition">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.sub}</p>
              </div>
            )}

            {/* Tampilan khusus "Continue Watching" */}
            {type === 'movie' && (
              <>
                <div className="absolute top-3 left-3 z-10 bg-nexus-base/80 border border-nexus-indigo/30 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold text-nexus-indigo">
                  {item.xp}
                </div>
                <img src={item.image} className="w-full h-40 object-cover group-hover:scale-110 transition duration-700 ease-in-out opacity-80 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-nexus-card via-nexus-card/40 to-transparent"></div>
                <div className="absolute bottom-0 w-full p-4">
                  <h3 className="font-bold text-sm text-white mb-3">{item.title}</h3>
                  <div className="w-full h-1.5 bg-nexus-base rounded-full overflow-hidden">
                    <div className="h-full bg-nexus-cyan rounded-full relative" style={{ width: item.progress }}>
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}