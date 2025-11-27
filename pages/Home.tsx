import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Features from '../components/Features';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';
import { motion } from 'framer-motion';

interface HomeProps {
  onNavigate: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero onNavigate={onNavigate} />
      <Services onNavigate={onNavigate} limit={3} />
      <Features />
      <Portfolio onNavigate={onNavigate} limit={4} />
      <Testimonials />
      <CtaSection onNavigate={onNavigate} />
    </motion.div>
  );
};
export default Home;