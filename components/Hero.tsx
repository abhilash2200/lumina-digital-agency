import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (route: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax Text
  const textY = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for mouse movement
  const springConfig = { damping: 25, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Inverse movement for background layers
  const x1 = useTransform(springX, [-0.5, 0.5], [-50, 50]);
  const y1 = useTransform(springY, [-0.5, 0.5], [-50, 50]);
  
  const x2 = useTransform(springX, [-0.5, 0.5], [30, -30]);
  const y2 = useTransform(springY, [-0.5, 0.5], [30, -30]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalize -0.5 to 0.5
    mouseX.set((clientX / innerWidth) - 0.5);
    mouseY.set((clientY / innerHeight) - 0.5);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
  };

  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.15 } }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Animated Gradient Mesh */}
        <motion.div 
          style={{ x: x1, y: y1 }}
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-neutral-800/40 rounded-full blur-[120px] opacity-60 mix-blend-overlay" 
        />
        <motion.div 
          style={{ x: x2, y: y2 }}
          className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-neutral-700/20 rounded-full blur-[100px] opacity-40 mix-blend-overlay" 
        />
        <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] animate-pulse" />
      </div>

      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center px-4 py-1.5 mb-8 border border-neutral-800 rounded-full bg-neutral-900/50 backdrop-blur-md shadow-lg"
          >
            <span className="relative flex h-2 w-2 mr-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-neutral-300">Accepting New Clients</span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-8 text-white leading-[0.9]"
          >
            We Build <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-600">
              Digital Growth
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            A modern digital marketing agency helping brands scale through data-driven strategies and premium aesthetics.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button
              onClick={() => onNavigate('contact')}
              className="group relative inline-flex items-center justify-center px-10 py-4 text-base font-bold text-black bg-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10">Get Started</span>
              <ArrowRight className="w-5 h-5 ml-2 relative z-10 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-white to-neutral-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              onClick={() => onNavigate('work')}
              className="px-10 py-4 text-base font-medium text-white border border-neutral-800 rounded-full hover:bg-white/5 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              View Work
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-neutral-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;