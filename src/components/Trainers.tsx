import React from 'react';
import { motion } from 'motion/react';

const Trainers = () => {
  const trainers = [
    {
      name: "Alex 'The Titan' Rivers",
      role: "Head Strength Coach",
      bio: "Former powerlifting champion with 15+ years of experience in hypertrophy and strength.",
      img: "https://i.ibb.co/xKw0wdms/927b89cf3fdf73b3ff02ba6c4dab732f.jpg"
    },
    {
      name: "Sarah 'Shred' Jenkins",
      role: "Fat Loss Specialist",
      bio: "Expert in metabolic conditioning and nutrition strategies for rapid body transformation.",
      img: "https://i.ibb.co/spc7J0Wc/627c9a612ccdc6ef00a191899fe77bb5.jpg"
    },
    {
      name: "Marcus Thorne",
      role: "Functional Fitness Expert",
      bio: "Specializes in mobility, core stability, and athletic performance for high-level athletes.",
      img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="trainers" className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block"
            >
              Expert Coaching
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black uppercase leading-tight"
            >
              Meet Your <br /> <span className="text-accent">Mentors</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/50 max-w-sm mb-4"
          >
            Our trainers are more than just coaches; they are elite professionals dedicated to pushing you beyond your limits.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[600px] overflow-hidden"
            >
              <img
                src={trainer.img}
                alt={trainer.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>

              <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-accent font-bold uppercase tracking-widest text-xs mb-2">{trainer.role}</div>
                <h3 className="text-3xl font-black uppercase mb-4">{trainer.name}</h3>
                <p className="text-white/60 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {trainer.bio}
                </p>
                <div className="mt-6 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-accent hover:text-black transition-colors cursor-pointer">IG</div>
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-accent hover:text-black transition-colors cursor-pointer">TW</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
