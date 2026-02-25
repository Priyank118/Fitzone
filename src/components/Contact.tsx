import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-display font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-8 leading-tight">
              Ready To <span className="text-accent">Start?</span>
            </h2>
            <p className="text-white/60 text-lg mb-12 max-w-md">
              Have questions about our programs or memberships? Drop us a message and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Call Us</div>
                  <div className="text-xl font-bold">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Email Us</div>
                  <div className="text-xl font-bold">hello@fitzone.com</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Visit Us</div>
                  <div className="text-xl font-bold">123 Fitness Ave, Metro City, NY</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-10 border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-white/50">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-black/50 border border-white/10 px-4 py-4 focus:border-accent outline-none transition-colors text-white"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-bold tracking-widest text-white/50">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-black/50 border border-white/10 px-4 py-4 focus:border-accent outline-none transition-colors text-white"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-white/50">Phone Number</label>
                <input
                  type="tel"
                  className="w-full bg-black/50 border border-white/10 px-4 py-4 focus:border-accent outline-none transition-colors text-white"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold tracking-widest text-white/50">Your Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-black/50 border border-white/10 px-4 py-4 focus:border-accent outline-none transition-colors text-white resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button className="btn-primary w-full flex items-center justify-center gap-3">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
