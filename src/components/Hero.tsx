import React from 'react';
import { motion } from 'framer-motion';
import { Flame, TrendingUp, Users, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-orange-900/20 to-red-900/20">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(251, 146, 60, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(239, 68, 68, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 40% 80%, rgba(251, 146, 60, 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(251, 146, 60, 0.15) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />
      </div>

      {/* Floating Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute top-32 right-8 bg-slate-800/80 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-4 text-center"
      >
        <TrendingUp className="text-orange-400 mx-auto mb-2" size={24} />
        <div className="text-white font-bold text-lg">$10K+</div>
        <div className="text-slate-400 text-sm">Monthly Potential</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute top-48 left-8 bg-slate-800/80 backdrop-blur-xl border border-orange-500/30 rounded-2xl p-4 text-center"
      >
        <Users className="text-orange-400 mx-auto mb-2" size={24} />
        <div className="text-white font-bold text-lg">1000+</div>
        <div className="text-slate-400 text-sm">Success Stories</div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="text-6xl mb-4">🔥</div>
          <div className="text-6xl mb-4">🚀</div>
        </motion.div>

        {/* Pushpa Style Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-red-600/20 to-orange-600/20 border-2 border-red-500/40 rounded-2xl p-6 max-w-4xl mx-auto backdrop-blur-xl">
            <div className="text-2xl md:text-4xl font-bold text-red-400 mb-2">
              "Pushpa naam sunke flower samjhe kya?"
            </div>
            <div className="text-3xl md:text-5xl font-black text-orange-400">
              FIRE HAI MAIN! 🔥
            </div>
            <div className="text-lg md:text-xl text-slate-300 mt-3 font-semibold">
              Main Jhukega Nahi... Sapne Poore Karunga! 💪
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight"
        >
          Stop Chasing{' '}
          <span className="text-orange-400">Paychecks</span>
          <br />
          Start Building{' '}
          <span className="text-red-400">Profits</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-slate-300 mb-6 max-w-4xl mx-auto leading-relaxed"
        >
          💼 <span className="text-orange-400 font-semibold">Business Opportunity in the Largest Industry</span>
          <br />
          We teach a <span className="text-orange-400 font-semibold">decades-proven system</span> to run your own business.
          <br />
          <span className="text-white font-semibold">No experience needed — just hunger.</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-slate-400 mb-8 max-w-3xl mx-auto"
        >
          If you have a <span className="text-orange-400 font-semibold">dream</span>, we have the <span className="text-orange-400 font-semibold">vehicle</span> to get you there.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-12 text-slate-300"
        >
          <div className="flex items-center space-x-2">
            <Award className="text-orange-400" size={20} />
            <span>Training</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="text-orange-400" size={20} />
            <span>Mentorship</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="text-orange-400" size={20} />
            <span>Leadership</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.a
            href="https://office.hgicrusade.com/register/ravipaladugu"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-6 rounded-full text-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-2xl"
          >
            🔥 JOIN NOW - GET STARTED
          </motion.a>
          
          <motion.a
            href="tel:6096747817"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-orange-500 text-orange-400 px-8 py-6 rounded-full text-xl font-bold hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            📞 Call (609) 674-7817
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-slate-400"
        >
          <p className="mb-2">Ready to take control of your financial future?</p>
          <p className="text-orange-400 font-semibold">DM "FIRE" to get started immediately</p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-orange-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;