import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const projects = [
  {
    title: "Aesop Skin",
    category: "Branding",
    image: "https://picsum.photos/800/600?random=1"
  },
  {
    title: "Mono Architecture",
    category: "Web Development",
    image: "https://picsum.photos/800/800?random=2"
  },
  {
    title: "FinTech Global",
    category: "Marketing",
    image: "https://picsum.photos/800/600?random=3"
  },
  {
    title: "Urban Wear",
    category: "Social Media",
    image: "https://picsum.photos/800/800?random=4"
  },
  {
    title: "Neon Future",
    category: "Web Development",
    image: "https://picsum.photos/800/600?random=5"
  },
  {
    title: "Eco Brew",
    category: "Branding",
    image: "https://picsum.photos/800/800?random=6"
  }
];

interface PortfolioProps {
  onNavigate?: (route: string) => void;
  limit?: number;
}

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        if (!imageRef.current || !containerRef.current) return;
        
        // Parallax effect on scroll
        gsap.fromTo(imageRef.current, 
            { y: -30 },
            {
                y: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            }
        );
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group relative cursor-pointer flex flex-col gap-6"
        >
            <div 
                ref={containerRef}
                className="overflow-hidden rounded-2xl bg-neutral-900 aspect-[4/3] relative w-full"
            >
                <img
                    ref={imageRef}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[120%] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                    style={{ transform: 'translateY(-30px)' }} // Initial offset for parallax
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Hover overlay button */}
                <div className={`absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <ArrowUpRight size={32} />
                    </div>
                </div>
            </div>
            
            <div className="flex justify-between items-end border-b border-neutral-800 pb-6 group-hover:border-neutral-600 transition-colors duration-500">
                <div>
                    <h3 className="text-3xl font-bold text-white mb-2 group-hover:translate-x-2 transition-transform duration-500">
                        {project.title}
                    </h3>
                    <p className="text-neutral-500 group-hover:translate-x-2 transition-transform duration-500 delay-75">
                        {project.category}
                    </p>
                </div>
                <div className="text-neutral-600 group-hover:text-white transition-colors duration-500">
                    0{index + 1}
                </div>
            </div>
        </motion.div>
    );
}

const Portfolio: React.FC<PortfolioProps> = ({ onNavigate, limit }) => {
  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="portfolio" className="py-32 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
              Selected Work
            </h2>
            <p className="text-neutral-400 text-lg max-w-md">
                Disruptive digital experiences for ambitious brands.
            </p>
          </motion.div>
          {onNavigate && (
            <button 
              onClick={() => onNavigate('work')}
              className="hidden md:flex items-center text-sm font-medium text-white bg-neutral-900 px-6 py-3 rounded-full hover:bg-neutral-800 transition-colors border border-neutral-800"
            >
              View All Projects <ArrowUpRight className="ml-2 w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        {onNavigate && (
          <div className="mt-16 text-center md:hidden">
            <button 
              onClick={() => onNavigate('work')}
              className="inline-flex items-center text-sm font-medium text-white border-b border-neutral-700 pb-1"
            >
              View All Projects <ArrowUpRight className="ml-1 w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;