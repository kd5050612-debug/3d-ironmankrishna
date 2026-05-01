import React from 'react';
import { motion } from 'framer-motion';

const models = [
  { id: "MK I", name: "The Prototype", year: "2008", image: "/mk1.png" },
  { id: "MK III", name: "The Icon", year: "2008", image: "/hero-fallback.png" },
  { id: "MK LXXXV", name: "Nanotech", year: "2023", image: "/hero-fallback.png" }
];

const Timeline = () => (
  <section id="legacy" className="py-32 px-8 bg-iron-black border-y border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-black text-white font-orbitron uppercase tracking-tighter">SUIT <span className="text-iron-red">EVOLUTION</span></h2>
      </div>
      <div className="relative flex flex-col gap-24">
        {models.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="w-full md:w-1/2 group relative aspect-video overflow-hidden rounded-3xl bg-iron-gunmetal flex items-center justify-center">
              <img src={m.image} alt={m.id} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 text-8xl font-black text-white/5 font-orbitron">{m.id}</span>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-iron-blue font-mono text-sm tracking-widest">{m.year}</span>
              <h3 className="text-3xl font-bold text-white mb-4 uppercase font-orbitron italic tracking-widest">{m.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Timeline;
