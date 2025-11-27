import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, BarChart2, Share2, PenTool, Layout, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onNavigate?: (route: string) => void;
  limit?: number;
}

export const allServices = [
  {
    icon: <BarChart2 size={32} />,
    title: "SEO Optimization",
    description: "Rank higher and drive organic traffic with data-backed search strategies."
  },
  {
    icon: <Share2 size={32} />,
    title: "Social Media",
    description: "Curated content and community management to elevate your brand presence."
  },
  {
    icon: <Globe size={32} />,
    title: "Paid Advertising",
    description: "High-ROI campaigns on Google, Facebook, and LinkedIn."
  },
  {
    icon: <Layout size={32} />,
    title: "Web Development",
    description: "Blazing fast Next.js websites built for conversion and aesthetics."
  },
  {
    icon: <Layers size={32} />,
    title: "Branding",
    description: "Complete visual identity systems that tell your unique story."
  },
  {
    icon: <PenTool size={32} />,
    title: "Content Creation",
    description: "Compelling copy and visuals that engage your target audience."
  }
];

const ServiceCard = ({ service, index }: { service: any, index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="service-card group relative p-8 rounded-2xl bg-neutral-900/40 border border-neutral-800 overflow-hidden"
    >
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.06), transparent 40%)`
        }}
      />
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.1), transparent 40%)`,
          maskImage: 'linear-gradient(black, black)',
          WebkitMaskImage: 'linear-gradient(black, black)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude'
        }}
      />

      <div className="relative z-10 text-neutral-500 group-hover:text-white transition-colors duration-500 mb-6 transform group-hover:scale-110 group-hover:-translate-y-1 inline-block">
        {service.icon}
      </div>
      
      <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:translate-x-1 transition-transform duration-300">
        {service.title}
      </h3>
      
      <p className="relative z-10 text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors">
        {service.description}
      </p>
    </div>
  );
};

const Services: React.FC<ServicesProps> = ({ onNavigate, limit }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const displayedServices = limit ? allServices.slice(0, limit) : allServices;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".service-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [limit]);

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-brand-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 md:flex md:justify-between md:items-end">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
            >
              Our Expertise
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-neutral-400 text-lg md:text-xl font-light"
            >
              We provide a full spectrum of digital services designed to scale your business in the modern economy.
            </motion.p>
          </div>
          {onNavigate && (
            <div className="hidden md:block">
              <button 
                onClick={() => onNavigate('services')}
                className="group flex items-center text-sm font-semibold text-white transition-opacity"
              >
                View All Services
                <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-white w-full ml-2"></span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;