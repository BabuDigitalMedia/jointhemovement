import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-orange-500/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">🔥</span>
              </div>
              <div className="flex flex-col">
                <span className="text-orange-400 font-bold text-sm uppercase tracking-wide">Join the Movement</span>
                <span className="text-white font-bold text-xl leading-tight">GrowShineFin</span>
              </div>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Empowering entrepreneurs to break free from the paycheck-to-paycheck cycle 
              and build lasting financial freedom through our proven business system. 
              Join the movement of thousands who have transformed their lives.
            </p>
            <div className="space-y-3">
              <a href="tel:6096747817" className="flex items-center space-x-3 text-slate-400 hover:text-orange-400 transition-colors">
                <Phone size={18} />
                <span>(609) 674-7817</span>
              </a>
              <a href="mailto:solve@growshinefin.com" className="flex items-center space-x-3 text-slate-400 hover:text-orange-400 transition-colors">
                <Mail size={18} />
                <span>solve@growshinefin.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#system" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Our System
                </a>
              </li>
              <li>
                <a href="#success" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Success Stories
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="https://vimeo.com/1097240329" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center space-x-1">
                  <span>Watch Video</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://office.hgicrusade.com/register/ravipaladugu" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center space-x-1">
                  <span>Join Now</span>
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a href="https://hgicrusade.com/ravipaladugu" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center space-x-1">
                  <span>HGI Crusade</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://web.zybrzeus.com/rp8f289c/social-links/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors text-sm flex items-center space-x-1">
                  <span>Social Links</span>
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-2xl p-6 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              Ready to Join the Movement?
            </h3>
            <p className="text-slate-400 mb-4">
              Don't wait another day. Your financial freedom is just one decision away.
            </p>
            <motion.a
              href="https://office.hgicrusade.com/register/ravipaladugu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3 rounded-full font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300"
            >
              🔥 JOIN THE MOVEMENT
            </motion.a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 Join the Movement - GrowShineFin. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-slate-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;