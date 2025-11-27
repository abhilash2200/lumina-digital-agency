import React from 'react';
import { motion } from 'framer-motion';
import Services from '../components/Services';
import { CheckCircle2, Search, Zap, Rocket } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (route: string) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const steps = [
    { icon: <Search />, title: "Discovery", desc: "We dive deep into your brand, audience, and goals." },
    { icon: <Zap />, title: "Strategy", desc: "We craft a data-driven roadmap to achieve your KPIs." },
    { icon: <CheckCircle2 />, title: "Execution", desc: "Our team builds, launches, and manages your campaigns." },
    { icon: <Rocket />, title: "Optimization", desc: "Continuous testing and refining for maximum ROI." }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen bg-brand-black"
    >
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Our Services</h1>
        <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
          Comprehensive digital solutions tailored for growth. From code to content, we cover every aspect of your online presence.
        </p>
      </div>

      <Services />

      <section className="py-24 bg-neutral-900/30 border-y border-neutral-800">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-16 text-center">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-brand-black border border-neutral-800">
                <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-white mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{step.desc}</p>
                {idx !== steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 right-[-20px] w-10 h-[1px] bg-neutral-700 z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Ready to get started?</h2>
        <button
          onClick={() => onNavigate('contact')}
          className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors"
        >
          Book a Consultation
        </button>
      </div>
    </motion.div>
  );
};

export default ServicesPage;