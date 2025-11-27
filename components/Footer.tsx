import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-6">Lumina.</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Premium digital marketing agency tailored for forward-thinking brands.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-neutral-500 text-sm">
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">SEO Optimization</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Paid Ads</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Web Development</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Branding</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-neutral-500 text-sm">
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact</button></li>
              <li><button onClick={() => onNavigate('work')} className="hover:text-white transition-colors">Case Studies</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Social</h4>
            <div className="flex space-x-4 text-neutral-400">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-600">
          <p>&copy; {new Date().getFullYear()} Lumina Digital. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-neutral-400">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;