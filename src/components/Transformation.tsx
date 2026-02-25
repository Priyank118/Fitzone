import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const Transformation = () => {
  const testimonials = [
    {
      name: "James Wilson",
      role: "Entrepreneur",
      text: "Fitzone completely changed my approach to fitness. The science-based programs actually work. I've lost 15kg and gained more energy than ever.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
      name: "Elena Rodriguez",
      role: "Marketing Director",
      text: "The personal training here is elite. My coach Marcus pushed me beyond what I thought was possible. The community is incredibly supportive.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    }
  ];

  return (
    <section className="section-padding bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block">Real Results</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-12 leading-tight">
              The <span className="text-accent">Transformation</span> Journey
            </h2>

            <div className="space-y-12">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="relative bg-white/5 p-8 border-l-4 border-accent"
                >
                  <Quote className="absolute top-4 right-4 text-accent/20" size={48} />
                  <div className="flex items-center gap-4 mb-6">
                    <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-accent" />
                    <div>
                      <h4 className="font-bold uppercase">{t.name}</h4>
                      <p className="text-white/40 text-xs uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-white/70 italic mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-accent text-accent" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop"
                    alt="Before"
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-white/10">Before</div>
                </div>
                <div className="aspect-[3/4] overflow-hidden border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                    alt="After"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 right-4 bg-accent text-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">After</div>
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <div className="aspect-[3/4] overflow-hidden border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
                    alt="Before"
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2070&auto=format&fit=crop"
                    alt="After"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-12 -right-12 w-32 h-32 bg-accent rounded-full flex items-center justify-center text-black text-center p-4 hidden md:flex"
            >
              <div className="text-[10px] font-black uppercase tracking-tighter leading-none">
                100% RESULTS <br /> GUARANTEED
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Transformation;
