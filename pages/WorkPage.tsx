import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../components/Portfolio';
import { ArrowUpRight } from 'lucide-react';

interface WorkPageProps {
  onNavigate: (route: string) => void;
}

const WorkPage: React.FC<WorkPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Development', 'Branding', 'Marketing', 'Social Media'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category.includes(filter));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen bg-brand-black"
    >
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Our Work</h1>
        <p className="text-xl text-neutral-400 max-w-2xl mb-12">
          A collection of digital experiences crafted with precision and passion.
        </p>

        {/* Filter */}
        <div className="flex flex-wrap gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
                filter === cat 
                  ? 'bg-white text-black border-white' 
                  : 'bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-600 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl bg-neutral-900 aspect-[4/3] mb-6 relative">
                 <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-neutral-500">{project.category}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-neutral-800 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="py-24 bg-neutral-900/30 text-center border-t border-neutral-800">
        <h2 className="text-3xl font-bold text-white mb-6">Have a project in mind?</h2>
        <button
          onClick={() => onNavigate('contact')}
          className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors"
        >
          Let's Talk
        </button>
      </div>
    </motion.div>
  );
};

export default WorkPage;