import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundAnimation from './components/BackgroundAnimation';
import CursorTrail from './components/CursorTrail';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentRoute]);

  const renderPage = () => {
    switch (currentRoute) {
      case 'services':
        return <ServicesPage onNavigate={setCurrentRoute} />;
      case 'work':
        return <WorkPage onNavigate={setCurrentRoute} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentRoute} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <Home onNavigate={setCurrentRoute} />;
    }
  };

  // Smooth ease-out cubic-bezier for premium feel
  const pageVariants = {
    initial: { 
      opacity: 0, 
      y: 20,
      filter: 'blur(10px)',
      scale: 0.98
    },
    animate: { 
      opacity: 1, 
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number] // Smooth iOS-like ease
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      filter: 'blur(10px)',
      scale: 0.98,
      transition: { 
        duration: 0.5, 
        ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number]
      }
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-brand-black text-brand-light font-sans selection:bg-white selection:text-black">
      {/* Abstract Background */}
      <BackgroundAnimation />
      
      {/* Smooth Cursor Trail */}
      <CursorTrail />
      
      <Navbar currentRoute={currentRoute} onNavigate={setCurrentRoute} />
      
      <main className="flex flex-col w-full relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={setCurrentRoute} />
    </div>
  );
};

export default App;