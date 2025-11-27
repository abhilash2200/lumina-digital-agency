import React from 'react';
import { motion } from 'framer-motion';

interface AboutPageProps {
  onNavigate: (route: string) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen bg-brand-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
              We are <span className="text-neutral-500">Lumina.</span>
            </h1>
            <p className="text-lg text-neutral-400 leading-relaxed mb-6">
              Founded on the belief that digital marketing shouldn't just be effective—it should be beautiful. We bridge the gap between creative artistry and technical performance.
            </p>
            <p className="text-lg text-neutral-400 leading-relaxed">
              Our team consists of senior developers, award-winning designers, and data strategists who are obsessed with growth. We don't just build websites; we build engines for your business.
            </p>
          </div>
          <div className="h-[400px] bg-neutral-900 rounded-2xl relative overflow-hidden border border-neutral-800">
             <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-neutral-800/20" />
             <div className="absolute bottom-8 left-8">
               <div className="text-6xl font-bold text-white mb-2">120+</div>
               <div className="text-sm text-neutral-500 uppercase tracking-widest">Projects Delivered</div>
             </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-neutral-800 py-16 mb-24">
          {[
            { label: "Years Experience", value: "08" },
            { label: "Team Members", value: "24" },
            { label: "Client ROI", value: "300%" },
            { label: "Awards Won", value: "14" },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-xs text-neutral-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-12">The Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group">
                <div className="aspect-square bg-neutral-900 rounded-xl mb-4 overflow-hidden relative">
                   <img src={`https://picsum.photos/400/400?random=${i + 20}`} alt="Team Member" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="text-xl font-bold text-white">Alex Morgan</h3>
                <p className="text-neutral-500 text-sm">Design Director</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;