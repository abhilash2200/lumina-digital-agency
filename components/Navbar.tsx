import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', route: 'services' },
    { name: 'Why Us', route: 'about' },
    { name: 'Work', route: 'work' },
  ];

  const handleNavClick = (route: string) => {
    onNavigate(route);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-brand-black/80 backdrop-blur-md border-brand-gray/30 py-4'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => handleNavClick('home')} 
          className="text-2xl font-bold tracking-tighter text-white z-50"
        >
          Lumina<span className="text-neutral-500">.</span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.route)}
              className={`text-sm font-medium transition-colors duration-200 ${
                currentRoute === link.route ? 'text-white' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2 text-sm font-semibold bg-white text-black rounded-full hover:bg-neutral-200 transition-colors"
          >
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-brand-black z-40 flex flex-col justify-center items-center"
          >
            <div className="flex flex-col space-y-6 text-center">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-2xl font-medium ${currentRoute === 'home' ? 'text-white' : 'text-neutral-400'}`}
              >
                Home
              </button>
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.route)}
                  className={`text-2xl font-medium ${currentRoute === link.route ? 'text-white' : 'text-neutral-400'}`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('contact')}
                className="mt-4 px-8 py-3 text-lg font-bold bg-white text-black rounded-full"
              >
                Let's Talk
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;