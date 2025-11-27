import React from 'react';
import { motion } from 'framer-motion';

interface CtaSectionProps {
  onNavigate?: (route: string) => void;
}

const CtaSection: React.FC<CtaSectionProps> = ({ onNavigate }) => {
  return (
    <section id="contact" className="py-40 bg-brand-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 to-transparent z-10" />
      
      {/* Animated Background Glow */}
      <motion.div 
        animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neutral-800/30 rounded-full blur-[150px]" 
      />

      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-10"
        >
          Ready to scale?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-neutral-400 mb-12 max-w-2xl mx-auto font-light"
        >
          Let's discuss how we can help your business grow. Schedule a free consultation call with our strategy team.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button
            onClick={() => onNavigate ? onNavigate('contact') : window.location.href = 'mailto:hello@lumina.agency'}
            className="group relative inline-block px-12 py-5 text-xl font-bold text-black bg-white rounded-full overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-105"
          >
             <span className="relative z-10 group-hover:text-black transition-colors">Start Your Project</span>
             <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;