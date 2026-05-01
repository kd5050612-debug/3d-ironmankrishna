import React from 'react';
import { motion } from 'framer-motion';

const ArcReactorLoader = ({ progress }: { progress: number }) => (
  <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black">
    <div className="relative mb-12 flex h-48 w-48 items-center justify-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border-4 border-[#4FC3F7]/20 border-t-[#4FC3F7]" />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-4 rounded-full border-2 border-[#4FC3F7]/30 border-b-[#4FC3F7]" />
      <div className="h-20 w-20 rounded-full bg-[#4FC3F7]/20 blur-xl animate-pulse" />
      <div className="absolute h-16 w-16 rounded-full border-4 border-[#4FC3F7] shadow-[0_0_30px_rgba(79,195,247,0.8)]" />
      <div className="absolute text-[#4FC3F7] font-bold text-xl font-sans">{Math.round(progress)}%</div>
    </div>
    <div className="w-64">
      <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-widest text-[#4FC3F7] font-sans">
        <span>Initializing Systems</span>
        <span>STARK OS v.4.2</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div className="h-full bg-[#4FC3F7] shadow-[0_0_10px_#4FC3F7]" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
      </div>
    </div>
  </div>
);

export default ArcReactorLoader;
