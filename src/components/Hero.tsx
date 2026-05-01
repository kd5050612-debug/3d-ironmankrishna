import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import ImageSequence from './ImageSequence';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const phase1Opacity = useTransform(smoothProgress, [0, 0.2, 0.3], [0, 1, 0]);
  const phase1Y = useTransform(smoothProgress, [0, 0.2, 0.3], [20, 0, -20]);
  const phase2Opacity = useTransform(smoothProgress, [0.4, 0.6, 0.7], [0, 1, 0]);
  const phase2Y = useTransform(smoothProgress, [0.4, 0.6, 0.7], [20, 0, -20]);
  const phase3Opacity = useTransform(smoothProgress, [0.8, 1], [0, 1]);
  const phase3Y = useTransform(smoothProgress, [0.8, 1], [20, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-iron-black">
        <ImageSequence progress={smoothProgress} folder="slide1" totalFrames={211} />
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-8">
          <motion.div style={{ opacity: phase1Opacity, y: phase1Y }} className="absolute text-center">
            <h2 className="text-sm font-bold uppercase tracking-[0.8em] text-iron-blue/60 mb-4">Initializing Systems</h2>
            <h1 className="font-orbitron text-5xl md:text-8xl font-black text-white">THE FUTURE IS <br /><span className="text-iron-red">ARMORED.</span></h1>
          </motion.div>
          <motion.div style={{ opacity: phase2Opacity, y: phase2Y }} className="absolute text-center">
            <h1 className="font-orbitron text-5xl md:text-8xl font-black text-white uppercase tracking-tighter">Power. Precision. <br /><span className="text-iron-gold">Legacy.</span></h1>
          </motion.div>
          <motion.div style={{ opacity: phase3Opacity, y: phase3Y }} className="absolute text-center">
            <h1 className="font-orbitron text-6xl md:text-9xl font-black text-white uppercase italic">BECOME <span className="text-iron-blue shadow-iron-blue drop-shadow-[0_0_15px_rgba(79,195,247,0.5)]">IRON.</span></h1>
            <div className="mt-12 flex justify-center gap-6">
              <button className="btn-primary pointer-events-auto">ACTIVATE SUIT</button>
              <button className="btn-secondary pointer-events-auto">EXPLORE SYSTEMS</button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
