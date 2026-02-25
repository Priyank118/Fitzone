import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Flame, User, Activity } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      icon: <Dumbbell size={40} />,
      title: "Strength Training",
      desc: "Build raw power and lean muscle with our expert-led weightlifting programs.",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Flame size={40} />,
      title: "Fat Loss Program",
      desc: "High-intensity metabolic conditioning designed to torch calories and shred body fat.",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <User size={40} />,
      title: "Personal Training",
      desc: "One-on-one coaching tailored specifically to your unique goals and physiology.",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Activity size={40} />,
      title: "Functional Fitness",
      desc: "Improve your everyday movement, mobility, and core strength for a better life.",
      img: "https://i.ibb.co/bRsxy1y4/eee5a69f979c1aa13997eb933c493806.jpg"
    }
  ];

  return (
    <section id="programs" className="section-padding bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            What We Offer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black uppercase"
          >
            Our Training <span className="text-transparent stroke-text">Programs</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-[500px] overflow-hidden bg-charcoal border border-white/10"
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={program.img}
                  alt={program.title}
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500 group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              </div>

              <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                <div className="text-accent mb-6 group-hover:scale-110 transition-transform duration-300 origin-left">
                  {program.icon}
                </div>
                <h3 className="text-2xl font-black uppercase mb-4">{program.title}</h3>
                <p className="text-white/60 mb-6 group-hover:text-white transition-colors">
                  {program.desc}
                </p>
                <button className="text-accent font-bold uppercase tracking-widest text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More <span>&rarr;</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
