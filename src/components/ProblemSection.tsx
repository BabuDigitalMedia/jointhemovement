import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, TrendingDown, AlertTriangle } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Trading Time for Money',
    description: 'Working 40+ hours a week just to make someone else rich while your dreams collect dust.',
    stat: '40+ hrs/week'
  },
  {
    icon: DollarSign,
    title: 'Living Paycheck to Paycheck',
    description: 'No matter how hard you work, there never seems to be enough left over to build real wealth.',
    stat: '78% of Americans'
  },
  {
    icon: TrendingDown,
    title: 'No Real Growth Potential',
    description: 'Your income is capped by your hours. Miss work = miss money. No leverage, no freedom.',
    stat: 'Linear Income'
  },
  {
    icon: AlertTriangle,
    title: 'Zero Financial Security',
    description: 'One emergency, one layoff, one economic downturn and everything falls apart.',
    stat: 'High Risk'
  }
];

const ProblemSection = () => {
  return (
    <section className="py-32 bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Tired of the{' '}
            <span className="text-red-400">Rat Race?</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            You're not alone. Millions of people are stuck in the same cycle, 
            working harder but never getting ahead. Sound familiar?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-slate-900/50 backdrop-blur-xl border border-red-500/20 rounded-3xl p-6 text-center hover:border-red-500/40 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-2xl mb-6"
              >
                <problem.icon className="text-red-400" size={28} />
              </motion.div>

              <div className="text-red-400 font-bold text-lg mb-2">
                {problem.stat}
              </div>

              <h3 className="text-xl font-semibold text-white mb-4">
                {problem.title}
              </h3>

              <p className="text-slate-400 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-red-500/10 border border-red-500/30 rounded-3xl p-8 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              What if there was a better way?
            </h3>
            <p className="text-xl text-slate-300 mb-6">
              What if you could build a business that works for you, 
              even when you're not working?
            </p>
            <div className="text-orange-400 font-bold text-2xl">
              There is. And we'll show you how. 👇
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;