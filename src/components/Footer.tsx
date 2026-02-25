import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <a href="#" className="text-3xl font-display font-black tracking-tighter text-white mb-6 block">
              FIT<span className="text-accent">ZONE</span>
            </a>
            <p className="text-white/50 max-w-sm mb-8 leading-relaxed">
              The ultimate destination for premium fitness and body transformation. We provide elite training for those who demand the best.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-black transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['About', 'Programs', 'Trainers', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-white/50 hover:text-accent transition-colors flex items-center gap-2 group">
                    {item} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-white/50 text-sm mb-4">Get fitness tips and exclusive offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/5 border border-white/10 px-4 py-2 outline-none focus:border-accent transition-colors w-full"
              />
              <button className="bg-accent text-black px-4 py-2 font-bold uppercase text-xs">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} FITZONE. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-white/30 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
