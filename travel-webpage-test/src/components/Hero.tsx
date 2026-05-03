import { motion } from 'motion/react';

export default function Hero() {
  return (
    <div id="hero-section" className="relative py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl"
        >
          <div className="w-12 h-1.5 bg-blue-600 mb-8"></div>
          <h1 className="text-6xl sm:text-7xl font-black text-slate-900 leading-[0.9] mb-8 font-display">
            LATEST TRAVEL<br/>
            <span className="text-blue-600">STORIES</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg">
            Discover breathtaking destinations and authentic local experiences curated by global travelers.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-4 pb-2"
        >
          <button className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all cursor-pointer">
            <span className="font-bold text-lg">←</span>
          </button>
          <button className="w-12 h-12 rounded-full border-2 border-slate-900 flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-all cursor-pointer">
            <span className="font-bold text-lg">→</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
