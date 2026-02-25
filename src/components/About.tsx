import React from 'react';
import { motion } from 'motion/react';
import { Award, Zap, Target } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Award className="text-accent" size={32} />,
      title: "Certified Coaches",
      desc: "Train with the best in the industry who are dedicated to your success."
    },
    {
      icon: <Zap className="text-accent" size={32} />,
      title: "Modern Equipment",
      desc: "State-of-the-art facilities designed for maximum performance."
    },
    {
      icon: <Target className="text-accent" size={32} />,
      title: "Science-Based Programs",
      desc: "Data-driven approach to fitness that guarantees measurable results."
    }
  ];

  return (
    <section id="about" className="section-padding bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-tight">
              We Don't Just Build Bodies, <br />
              <span className="text-accent">We Build Legacies.</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Fitzone was founded on the principle that fitness should be a transformative experience. We provide more than just a gym; we provide a high-performance environment where ambitious individuals push their limits and achieve greatness.
            </p>
            <div className="space-y-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-white/5 flex items-center justify-center border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase mb-2">{item.title}</h4>
                    <p className="text-white/50">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden border-8 border-accent/20">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                alt="Trainer"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stat */}
            <div className="absolute -bottom-8 -left-8 bg-accent p-8 text-black hidden md:block">
              <div className="text-5xl font-black">10+</div>
              <div className="text-sm font-bold uppercase tracking-widest">Years of Excellence</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
