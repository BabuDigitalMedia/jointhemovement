import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Shield, Rocket } from 'lucide-react';

const solutions = [
  {
    icon: Target,
    title: 'Proven System',
    description: 'A decades-tested business model that has created thousands of successful entrepreneurs.',
    benefit: 'No guesswork'
  },
  {
    icon: Zap,
    title: 'Fast Implementation',
    description: 'Start seeing results in weeks, not years. Our system is designed for rapid deployment.',
    benefit: 'Quick results'
  },
  {
    icon: Shield,
    title: 'Full Support',
    description: 'Complete training, ongoing mentorship, and a community of successful business owners.',
    benefit: 'Never alone'
  },
  {
    icon: Rocket,
    title: 'Unlimited Potential',
    description: 'Your income is only limited by your ambition. Scale as big as you want to go.',
    benefit: 'No ceiling'
  }
];

const SolutionSection = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-slate-900 via-orange-900/10 to-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            The{' '}
            <span className="text-orange-400">Solution</span>{' '}
            You've Been Looking For
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Stop trading time for money. Start building a business that generates 
            income whether you're working or sleeping.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-6 text-center hover:border-orange-500/40 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl mb-6"
              >
                <solution.icon className="text-orange-400" size={28} />
              </motion.div>

              <div className="text-orange-400 font-bold text-sm mb-2 uppercase tracking-wide">
                {solution.benefit}
              </div>

              <h3 className="text-xl font-semibold text-white mb-4">
                {solution.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Break Free?
            </h3>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Join thousands of people who have already transformed their lives 
              with our proven business system. Your financial freedom starts today.
            </p>
            <motion.a
              href="https://office.hgicrusade.com/register/ravipaladugu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-6 rounded-full text-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-2xl"
            >
              🚀 START YOUR JOURNEY NOW
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;