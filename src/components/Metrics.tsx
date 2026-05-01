import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: "Power Output", value: 12.5, unit: "PJ", color: "text-iron-blue", target: 98 },
  { label: "Flight Speed", value: 7.5, unit: "Mach", color: "text-iron-red", target: 85 },
  { label: "Defense Rating", value: 100, unit: "S-Tier", color: "text-iron-gold", target: 100 },
  { label: "Energy Capacity", value: 100, unit: "YR", color: "text-cyan-400", target: 92 },
];

const Metrics = () => (
  <section id="systems" className="py-32 px-8 bg-iron-black relative overflow-hidden">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div><h2 className="text-4xl md:text-6xl font-black text-white font-orbitron uppercase italic">COMBAT <span className="text-iron-blue">READINESS</span></h2></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((s, i) => (
          <div key={s.label}>
            <div className="flex justify-between items-end mb-4">
              <span className="text-xs font-bold uppercase tracking-widest text-iron-text/50">{s.label}</span>
              <span className={`text-2xl font-black font-orbitron ${s.color}`}>{s.value}{s.unit}</span>
            </div>
            <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.target}%` }} className={`h-full ${s.color.replace('text-', 'bg-')}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Metrics;
