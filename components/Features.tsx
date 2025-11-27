import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <TrendingUp size={24} />,
    title: "Data-Driven Strategy",
    description: "We don't guess. We analyze data to make informed decisions that maximize ROI."
  },
  {
    icon: <Users size={24} />,
    title: "Expert Team",
    description: "A dedicated team of senior developers, designers, and marketers at your disposal."
  },
  {
    icon: <CheckCircle2 size={24} />,
    title: "Transparent Reporting",
    description: "Clear, real-time dashboards so you always know where your budget is going."
  },
  {
    icon: <Zap size={24} />,
    title: "Rapid Execution",
    description: "We move fast. From concept to launch, we optimize for speed and quality."
  }
];

const Features: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".feature-item", 
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-32 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <div>
          <motion.h2 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight"
          >
            Why leading brands <br/> 
            <span className="text-neutral-500">choose Lumina.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-neutral-400 text-xl mb-12 leading-relaxed max-w-lg font-light"
          >
            We bridge the gap between creative artistry and technical performance. We aren't just an agency; we are your growth partner.
          </motion.p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="feature-item group">
                <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white mb-5 group-hover:bg-white group-hover:text-black transition-colors duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-base text-neutral-500 leading-relaxed group-hover:text-neutral-400 transition-colors">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Animated Visual */}
        <div className="relative h-[600px] w-full bg-neutral-900/20 rounded-3xl overflow-hidden border border-neutral-800/50 feature-item backdrop-blur-sm">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 z-10" />
           
           {/* Floating Rings */}
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-neutral-800/60 rounded-full" 
           />
           <motion.div 
             animate={{ rotate: -360 }}
             transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-dashed border-neutral-700/40 rounded-full" 
           />
           
           {/* Floating Glow */}
           <motion.div 
             animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white rounded-full blur-[100px] opacity-30" 
           />
           
           <div className="absolute bottom-12 left-12 z-20">
             <div className="text-7xl font-bold text-white mb-2">98%</div>
             <div className="text-neutral-400 text-sm uppercase tracking-[0.2em]">Client Retention Rate</div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Features;