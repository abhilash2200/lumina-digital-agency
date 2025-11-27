import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen bg-brand-black"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 py-12">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">Let's start a project together.</h1>
          <p className="text-xl text-neutral-400 mb-12 max-w-md">
            We help ambitious brands scale. Fill out the form and our strategy team will get back to you within 24 hours.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white shrink-0">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Email Us</h3>
                <p className="text-neutral-500">hello@lumina.agency</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Visit Us</h3>
                <p className="text-neutral-500">1200 Market St, Suite 404<br/>San Francisco, CA 94102</p>
              </div>
            </div>

             <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white shrink-0">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Call Us</h3>
                <p className="text-neutral-500">+1 (555) 000-0000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-neutral-900/30 p-8 md:p-12 rounded-3xl border border-neutral-800">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Name</label>
                <input type="text" className="w-full bg-transparent border-b border-neutral-700 pb-2 text-white focus:outline-none focus:border-white transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Email</label>
                <input type="email" className="w-full bg-transparent border-b border-neutral-700 pb-2 text-white focus:outline-none focus:border-white transition-colors" placeholder="john@company.com" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Services Interested In</label>
              <select className="w-full bg-transparent border-b border-neutral-700 pb-2 text-white focus:outline-none focus:border-white transition-colors [&>option]:bg-brand-black">
                <option>Web Development</option>
                <option>SEO & Marketing</option>
                <option>Branding</option>
                <option>Other</option>
              </select>
            </div>

             <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Budget Range</label>
                <select className="w-full bg-transparent border-b border-neutral-700 pb-2 text-white focus:outline-none focus:border-white transition-colors [&>option]:bg-brand-black">
                  <option>$5k - $10k</option>
                  <option>$10k - $25k</option>
                  <option>$25k - $50k</option>
                  <option>$50k+</option>
                </select>
              </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-neutral-700 pb-2 text-white focus:outline-none focus:border-white transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
            </div>

            <button type="button" className="w-full py-4 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors mt-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;