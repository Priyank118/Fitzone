import React from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "49",
      features: [
        "Standard Gym Access",
        "Locker Room Access",
        "1 Free Personal Session",
        "Basic Workout Plan",
        "Community Support"
      ],
      isPopular: false
    },
    {
      name: "Pro",
      price: "89",
      features: [
        "24/7 Premium Access",
        "All Group Classes",
        "Weekly PT Sessions",
        "Custom Nutrition Plan",
        "Transformation Tracking",
        "Sauna & Recovery Zone"
      ],
      isPopular: true
    },
    {
      name: "Elite",
      price: "149",
      features: [
        "VIP Private Access",
        "Daily PT Sessions",
        "Personal Nutritionist",
        "Physiotherapy Support",
        "Guest Passes (5/mo)",
        "Complimentary Supplements"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="section-padding bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Membership Plans
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black uppercase"
          >
            Choose Your <span className="text-accent">Level</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-10 border ${
                plan.isPopular ? 'border-accent bg-accent/5' : 'border-white/10 bg-white/5'
              } flex flex-col h-full`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-black px-6 py-1 font-bold uppercase text-xs tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-black uppercase mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black">$</span>
                  <span className="text-7xl font-black">{plan.price}</span>
                  <span className="text-white/50 font-bold uppercase tracking-widest text-xs">/ Month</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-3">
                    <Check size={18} className="text-accent flex-shrink-0" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 font-bold uppercase tracking-widest transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-accent text-black hover:bg-white'
                    : 'bg-white/10 text-white hover:bg-white hover:text-black'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
