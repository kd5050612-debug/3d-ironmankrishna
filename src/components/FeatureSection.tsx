import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Zap, Cpu, Shield, Wind } from 'lucide-react';
import ImageSequence from './ImageSequence';

const features = [
  { title: "Repulsor Systems", desc: "Directed energy output for tactical maneuvers.", icon: Zap, color: "from-iron-red to-orange-600" },
  { title: "Arc Reactor Core", desc: "Sustainable clean energy source.", icon: Cpu, color: "from-iron-blue to-cyan-400" },
  { title: "AI Integration", desc: "Real-time tactical analysis with J.A.R.V.I.S.", icon: Shield, color: "from-iron-gold to-yellow-500" },
  { title: "Flight Stabilization", desc: "Supersonic flight aero-dynamic control.", icon: Wind, color: "from-gray-400 to-iron-gunmetal" }
];

const FeatureSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const contentOpacity = useTransform(smoothProgress, [0.3, 0.5, 0.8, 1], [0, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0.3, 0.5, 0.8, 1], [50, 0, 0, -50]);

  return (
    <div ref={containerRef} id="technology" className="relative h-[300vh] w-full bg-iron-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ImageSequence progress={smoothProgress} folder="slide2" totalFrames={211} />
        <motion.div style={{ opacity: contentOpacity, y: contentY }} className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-8">
          <div className="max-w-7xl mx-auto w-full">
            <div className="mb-12 text-center md:text-left pointer-events-auto">
              <h4 className="text-iron-blue text-xs font-bold uppercase tracking-[0.5em] mb-4">Advanced Defense Systems</h4>
              <h2 className="text-5xl md:text-7xl font-black text-white font-orbitron italic drop-shadow-xl">ENGINEERED. <br /><span className="text-iron-blue">INVINCIBLE.</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pointer-events-auto">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 md:p-8 group relative overflow-hidden bg-iron-black/80 hover:bg-iron-black transition-colors"
                >
                  <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-20 transition-opacity blur-3xl`} />
                  <div className="relative z-10">
                    <div className="mb-6 inline-flex p-3 rounded-xl bg-white/5 border border-white/10 text-white group-hover:text-iron-blue transition-colors shadow-lg"><f.icon size={32} /></div>
                    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">{f.title}</h3>
                    <p className="text-iron-text/80 text-sm">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeatureSection;
