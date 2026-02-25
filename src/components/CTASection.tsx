import React from 'react';
import { motion } from 'motion/react';

const CTASection = () => {
  return (
    <section className="py-32 bg-accent relative overflow-hidden">
      {/* Background Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
        <div className="text-[20vw] font-black text-black whitespace-nowrap">
          NO EXCUSES • NO EXCUSES • NO EXCUSES
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-black text-black uppercase mb-12 leading-none"
        >
          Ready To Start Your <br /> Transformation?
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <button className="px-12 py-6 bg-black text-white font-black uppercase tracking-[0.2em] text-xl hover:bg-white hover:text-black transition-all duration-500 transform hover:scale-105 active:scale-95">
            Join Fitzone Today
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
