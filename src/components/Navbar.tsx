import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-b border-orange-500/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">🔥</span>
            </div>
            <div className="flex flex-col">
              <span className="text-orange-400 font-bold text-sm uppercase tracking-wide">Join the Movement</span>
              <span className="text-white font-bold text-lg leading-tight">GrowShineFin</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#system" className="text-slate-300 hover:text-orange-400 transition-colors">
              The System
            </a>
            <a href="#success" className="text-slate-300 hover:text-orange-400 transition-colors">
              Success Stories
            </a>
            <a href="https://vimeo.com/1097240329" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-orange-400 transition-colors">
              Watch Video
            </a>
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:6096747817" className="flex items-center space-x-2 text-slate-300 hover:text-orange-400 transition-colors">
              <Phone size={16} />
              <span>(609) 674-7817</span>
            </a>
            <a href="mailto:solve@growshinefin.com" className="flex items-center space-x-2 text-slate-300 hover:text-orange-400 transition-colors">
              <Mail size={16} />
              <span>solve@growshinefin.com</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-slate-700"
          >
            <div className="flex flex-col space-y-4 pt-4">
              <a href="#system" className="text-slate-300 hover:text-orange-400 transition-colors" onClick={() => setIsOpen(false)}>
                The System
              </a>
              <a href="#success" className="text-slate-300 hover:text-orange-400 transition-colors" onClick={() => setIsOpen(false)}>
                Success Stories
              </a>
              <a href="https://vimeo.com/1097240329" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-orange-400 transition-colors" onClick={() => setIsOpen(false)}>
                Watch Video
              </a>
              <div className="pt-4 border-t border-slate-700">
                <a href="tel:6096747817" className="flex items-center space-x-2 text-slate-300 hover:text-orange-400 transition-colors mb-2">
                  <Phone size={16} />
                  <span>(609) 674-7817</span>
                </a>
                <a href="mailto:solve@growshinefin.com" className="flex items-center space-x-2 text-slate-300 hover:text-orange-400 transition-colors">
                  <Mail size={16} />
                  <span>solve@growshinefin.com</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;