import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-brand-dark border-y border-brand-gray/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Don't take our word for it.</h2>
          <p className="text-neutral-400">Trusted by fast-growing startups and established enterprises.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "Lumina transformed our digital presence. The ROI on our paid ads increased by 200% in just 3 months.",
              author: "Sarah Jenkins",
              role: "CMO, TechFlow",
              image: "https://picsum.photos/100/100?random=10"
            },
            {
              quote: "The attention to detail in the design and development process was unmatched. Truly a premium agency.",
              author: "David Chen",
              role: "Founder, Apex",
              image: "https://picsum.photos/100/100?random=11"
            },
            {
              quote: "Finally, an agency that understands both data and aesthetics. Highly recommended.",
              author: "Elena Rodriguez",
              role: "Director, Vogue Interiors",
              image: "https://picsum.photos/100/100?random=12"
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-brand-black p-8 rounded-2xl border border-neutral-800 relative"
            >
              <Quote className="absolute top-8 right-8 text-neutral-800" size={40} />
              <p className="text-neutral-300 text-lg leading-relaxed mb-8 relative z-10">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.author} 
                  className="w-12 h-12 rounded-full grayscale object-cover" 
                />
                <div>
                  <h4 className="text-white font-semibold">{item.author}</h4>
                  <p className="text-sm text-neutral-500">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;