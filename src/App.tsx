import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Shield, ArrowRight, Instagram, Mail, Globe, Cpu, Zap, Crosshair } from 'lucide-react';
import ImageSequence from './components/ImageSequence';
import ArcReactorLoader from './components/ArcReactorLoader';

function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [suitActivated, setSuitActivated] = useState(false);

  useEffect(() => {
    let startTime: number | null = null;
    const duration = 2500; // 2.5 seconds boot time

    const animateBoot = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smoother progress
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setBootProgress(easeOutQuart * 100);

      if (progress < 1) {
        requestAnimationFrame(animateBoot);
      } else {
        setTimeout(() => setIsBooting(false), 300); // Small pause at 100%
      }
    };

    requestAnimationFrame(animateBoot);
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Slide 1 runs from 0 to 0.5 overall scroll
  const slide1Progress = useTransform(smoothProgress, [0, 0.5], [0, 1]);
  // Slide 2 runs from 0.5 to 1 overall scroll
  const slide2Progress = useTransform(smoothProgress, [0.5, 1], [0, 1]);

  // Hero UI Opacity
  const heroOpacity = useTransform(smoothProgress, [0, 0.2, 0.4], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.4], [0, -100]);

  // Feature UI Opacity
  const featureOpacity = useTransform(smoothProgress, [0.4, 0.6, 0.8, 1], [0, 1, 1, 0]);
  const featureY = useTransform(smoothProgress, [0.4, 0.6], [100, 0]);

  return (
    <div className="bg-black font-sans text-white">
      {isBooting && <ArcReactorLoader progress={bootProgress} />}
      
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 w-full pointer-events-none">
        <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto pointer-events-auto">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Shield size={24} className="text-[#4FC3F7]" />
              <span className="text-white font-semibold text-lg tracking-widest uppercase">STARK</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-white/80 hover:text-[#4FC3F7] transition-colors text-sm font-medium uppercase tracking-wider">Armor</a>
              <a href="#" className="text-white/80 hover:text-[#4FC3F7] transition-colors text-sm font-medium uppercase tracking-wider">Technology</a>
              <a href="#" className="text-white/80 hover:text-[#4FC3F7] transition-colors text-sm font-medium uppercase tracking-wider">Legacy</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-white text-sm font-medium hover:text-[#4FC3F7] transition-colors uppercase tracking-wider">Access</button>
            <button className="liquid-glass rounded-full px-6 py-2 text-[#4FC3F7] text-sm font-bold hover:bg-white/5 transition-colors uppercase tracking-wider">Initialize</button>
          </div>
        </div>
      </nav>

      {/* Slide 1 - Hero Section */}
      <div className="h-[300vh] relative w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="absolute inset-0">
            <ImageSequence progress={slide1Progress} folder="slide1" totalFrames={211} />
          </div>
          
          {/* Liquid Glass Hero Content */}
          <motion.main 
            style={{ opacity: heroOpacity, y: heroY }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 py-12 text-center"
          >
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              The future is armored
            </h1>
            
            <div className="max-w-xl w-full space-y-6">
              <form className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 w-full pointer-events-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter authorization code" 
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 text-base min-w-0"
                  required
                />
                <button type="submit" className="bg-[#4FC3F7] rounded-full p-3 text-black hover:bg-white transition-colors flex-shrink-0 shadow-[0_0_15px_rgba(79,195,247,0.5)]">
                  <ArrowRight size={20} />
                </button>
              </form>
              
              <p className="text-white text-sm leading-relaxed px-4 opacity-80 font-sans">
                Stay updated with the latest defense systems and repulsor tech. Subscribe to the Stark Industries telemetry feed today and never miss an upgrade.
              </p>
              
              <div className="pt-2">
                <button 
                  onClick={() => setSuitActivated(true)}
                  className="liquid-glass rounded-full px-8 py-3 text-[#4FC3F7] text-sm font-bold hover:bg-white/5 transition-colors uppercase tracking-wider border border-[#4FC3F7]/30 shadow-[inset_0_0_10px_rgba(79,195,247,0.2)] pointer-events-auto"
                >
                  Activate Suit
                </button>
              </div>
            </div>
          </motion.main>

          {/* Social Footer */}
          <motion.footer 
            style={{ opacity: heroOpacity }}
            className="absolute bottom-12 left-0 right-0 z-10 flex justify-center gap-4 w-full pointer-events-auto"
          >
            <a href="https://www.instagram.com/anime_fantasy_07?igsh=a2kxa3A2dHJ4eHE1" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="liquid-glass rounded-full p-4 text-white/80 hover:text-[#4FC3F7] hover:bg-white/5 transition-all">
              <Instagram size={20} />
            </a>
            <a href="mailto:kri123sh45na@gmail.com" aria-label="Email" className="liquid-glass rounded-full p-4 text-white/80 hover:text-[#4FC3F7] hover:bg-white/5 transition-all">
              <Mail size={20} />
            </a>
            <a href="#" aria-label="Global" className="liquid-glass rounded-full p-4 text-white/80 hover:text-[#4FC3F7] hover:bg-white/5 transition-all">
              <Globe size={20} />
            </a>
          </motion.footer>
        </div>
      </div>

      {/* Slide 2 - Feature Section */}
      <div className="h-[300vh] relative w-full bg-black">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <div className="absolute inset-0">
            <ImageSequence progress={slide2Progress} folder="slide2" totalFrames={211} />
          </div>

          {/* Liquid Glass Feature Cards */}
          <motion.div 
            style={{ opacity: featureOpacity, y: featureY }}
            className="absolute inset-0 z-10 flex items-center justify-center p-8 pointer-events-none"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
              
              <div className="liquid-glass p-8 rounded-3xl flex flex-col items-center text-center gap-4 pointer-events-auto">
                <div className="p-4 bg-[#4FC3F7]/10 rounded-full border border-[#4FC3F7]/30">
                  <Cpu className="text-[#4FC3F7]" size={32} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Neural Interface</h3>
                <p className="text-sm text-white/70">Seamless cognitive integration with the Mark series AI for nanosecond response times.</p>
              </div>

              <div className="liquid-glass p-8 rounded-3xl flex flex-col items-center text-center gap-4 pointer-events-auto md:translate-y-12">
                <div className="p-4 bg-[#8B0000]/10 rounded-full border border-[#8B0000]/30">
                  <Zap className="text-[#8B0000]" size={32} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Arc Reactor</h3>
                <p className="text-sm text-white/70">Next-generation palladium core replacement delivering 10 gigajoules per second.</p>
              </div>

              <div className="liquid-glass p-8 rounded-3xl flex flex-col items-center text-center gap-4 pointer-events-auto">
                <div className="p-4 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30">
                  <Crosshair className="text-[#D4AF37]" size={32} />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Targeting AI</h3>
                <p className="text-sm text-white/70">Advanced predictive targeting system capable of tracking multiple supersonic threats.</p>
              </div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Full Screen Activated Video Overlay */}
      {suitActivated && (
        <div 
          className="fixed inset-0 z-[200] bg-black cursor-pointer"
          onClick={() => setSuitActivated(false)}
        >
          <video 
            src="/video/activation.mp4"
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      )}
    </div>
  );
}

export default App;
