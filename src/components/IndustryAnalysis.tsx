import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Globe, Users, Shield, Zap, Target, Award, CheckCircle, ArrowRight } from 'lucide-react';

const marketData = [
  {
    industry: 'Financial Services',
    value: '$109T',
    growth: '8.2%',
    icon: DollarSign,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30'
  },
  {
    industry: 'Real Estate',
    value: '$32T',
    growth: '4.1%',
    icon: Globe,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30'
  },
  {
    industry: 'Retail',
    value: '$24T',
    growth: '3.8%',
    icon: Users,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30'
  }
];

const businessAdvantages = [
  {
    icon: TrendingUp,
    title: 'High Recurring Revenue',
    description: 'Build a business with predictable, recurring income streams that compound over time.',
    benefits: ['Monthly residual income', 'Compound growth potential', 'Passive income streams']
  },
  {
    icon: Zap,
    title: 'Multiple Income Streams',
    description: 'Diversify your revenue with various financial products and services.',
    benefits: ['Insurance products', 'Investment services', 'Financial planning', 'Wealth management']
  },
  {
    icon: Globe,
    title: 'Unlimited Scalability',
    description: 'Scale your business without geographical limitations or inventory constraints.',
    benefits: ['Remote work capability', 'Global market access', 'Digital delivery', 'No physical inventory']
  },
  {
    icon: Shield,
    title: 'Low Overhead Costs',
    description: 'Start and run your business with minimal operational expenses.',
    benefits: ['Home-based operation', 'No inventory costs', 'Digital tools', 'Flexible schedule']
  }
];

const marketDemand = [
  {
    segment: 'Individuals',
    needs: ['Life Insurance', 'Retirement Planning', 'Investment Guidance', 'Debt Management', 'Emergency Funds'],
    market: '$45T',
    growth: '9.1%'
  },
  {
    segment: 'Small Businesses',
    needs: ['Business Insurance', 'Employee Benefits', 'Business Loans', 'Cash Flow Management', 'Succession Planning'],
    market: '$38T',
    growth: '7.8%'
  },
  {
    segment: 'Corporations',
    needs: ['Risk Management', 'Employee Benefits', 'Corporate Insurance', 'Investment Management', 'Financial Advisory'],
    market: '$26T',
    growth: '8.5%'
  }
];

const competitiveAnalysis = [
  {
    factor: 'Market Saturation',
    status: 'Low',
    description: 'Massive underserved market with growing demand',
    color: 'text-green-400'
  },
  {
    factor: 'Entry Barriers',
    status: 'Moderate',
    description: 'Licensing required but training provided',
    color: 'text-yellow-400'
  },
  {
    factor: 'Initial Investment',
    status: 'Low',
    description: 'Minimal startup costs compared to other industries',
    color: 'text-green-400'
  },
  {
    factor: 'Income Potential',
    status: 'Unlimited',
    description: 'No cap on earnings - scale as big as you want',
    color: 'text-green-400'
  }
];

const actionSteps = [
  {
    step: 1,
    title: 'Initial Assessment',
    description: 'Evaluate your goals and commitment level',
    timeline: 'Week 1'
  },
  {
    step: 2,
    title: 'Training Program',
    description: 'Complete comprehensive business training',
    timeline: 'Weeks 2-6'
  },
  {
    step: 3,
    title: 'Licensing Process',
    description: 'Obtain necessary licenses and certifications',
    timeline: 'Weeks 4-8'
  },
  {
    step: 4,
    title: 'Business Launch',
    description: 'Start building your client base and income',
    timeline: 'Week 8+'
  }
];

const IndustryAnalysis = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-slate-900 via-green-900/10 to-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Why{' '}
            <span className="text-green-400">Financial Services</span>{' '}
            is the Smart Choice
          </h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
            A comprehensive analysis of why starting a financial services business 
            offers the best opportunity for building lasting wealth and freedom.
          </p>
        </motion.div>

        {/* Market Size Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Market Size & Growth Comparison
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {marketData.map((market, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${market.bgColor} ${market.borderColor} border-2 rounded-3xl p-8 text-center hover:scale-105 transition-all duration-300`}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`inline-flex items-center justify-center w-16 h-16 ${market.bgColor} ${market.borderColor} border rounded-2xl mb-6`}
                >
                  <market.icon className={market.color} size={28} />
                </motion.div>
                <h4 className="text-2xl font-bold text-white mb-2">
                  {market.industry}
                </h4>
                <div className={`text-4xl font-bold ${market.color} mb-2`}>
                  {market.value}
                </div>
                <div className="text-slate-400 mb-4">Global Market Value</div>
                <div className={`${market.color} font-semibold`}>
                  +{market.growth} Annual Growth
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center mt-8"
          >
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 max-w-2xl mx-auto">
              <h4 className="text-2xl font-bold text-green-400 mb-2">
                🏆 Financial Services Wins
              </h4>
              <p className="text-slate-300">
                3.4x larger than real estate, 4.5x larger than retail, with the highest growth rate
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Business Advantages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Unique Business Advantages
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {businessAdvantages.map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8 hover:border-green-500/40 transition-all duration-300"
              >
                <div className="flex items-start space-x-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex-shrink-0 w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-2xl flex items-center justify-center"
                  >
                    <advantage.icon className="text-green-400" size={28} />
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold text-white mb-4">
                      {advantage.title}
                    </h4>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      {advantage.description}
                    </p>
                    <div className="space-y-2">
                      {advantage.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-3">
                          <CheckCircle className="text-green-400 flex-shrink-0" size={16} />
                          <span className="text-slate-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Market Demand */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Massive Market Demand
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {marketDemand.map((segment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8 hover:border-green-500/40 transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold text-white mb-2">
                    {segment.segment}
                  </h4>
                  <div className="text-3xl font-bold text-green-400 mb-1">
                    {segment.market}
                  </div>
                  <div className="text-slate-400 text-sm mb-2">Market Size</div>
                  <div className="text-green-400 font-semibold">
                    +{segment.growth} Growth
                  </div>
                </div>
                <div className="space-y-3">
                  <h5 className="text-white font-semibold mb-3">Essential Services Needed:</h5>
                  {segment.needs.map((need, needIndex) => (
                    <div key={needIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{need}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Competitive Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Competitive Landscape Analysis
          </h3>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {competitiveAnalysis.map((factor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {factor.factor}
                  </h4>
                  <div className={`text-2xl font-bold ${factor.color} mb-3`}>
                    {factor.status}
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {factor.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Long-term Potential */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Long-term Wealth Building Potential
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl p-8 text-center"
            >
              <Target className="text-green-400 mx-auto mb-4" size={32} />
              <h4 className="text-2xl font-bold text-white mb-4">
                Wealth Building
              </h4>
              <ul className="text-slate-300 space-y-2 text-left">
                <li>• Residual income streams</li>
                <li>• Compound growth potential</li>
                <li>• Multiple revenue sources</li>
                <li>• Asset accumulation</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl p-8 text-center"
            >
              <TrendingUp className="text-green-400 mx-auto mb-4" size={32} />
              <h4 className="text-2xl font-bold text-white mb-4">
                Business Expansion
              </h4>
              <ul className="text-slate-300 space-y-2 text-left">
                <li>• Team building opportunities</li>
                <li>• Geographic expansion</li>
                <li>• Service diversification</li>
                <li>• Leadership development</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl p-8 text-center"
            >
              <Award className="text-green-400 mx-auto mb-4" size={32} />
              <h4 className="text-2xl font-bold text-white mb-4">
                Exit Strategies
              </h4>
              <ul className="text-slate-300 space-y-2 text-left">
                <li>• Business sale potential</li>
                <li>• Succession planning</li>
                <li>• Passive income transition</li>
                <li>• Legacy building</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Action Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Your Path to Financial Services Success
          </h3>
          <div className="max-w-4xl mx-auto">
            {actionSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                  {step.step}
                </div>
                <div className="flex-1 bg-slate-800/50 backdrop-blur-xl border border-green-500/20 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">
                        {step.title}
                      </h4>
                      <p className="text-slate-400">
                        {step.description}
                      </p>
                    </div>
                    <div className="text-green-400 font-semibold text-sm">
                      {step.timeline}
                    </div>
                  </div>
                </div>
                {index < actionSteps.length - 1 && (
                  <ArrowRight className="text-slate-600 ml-4" size={24} />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold text-white mb-6">
              The Data is Clear: Financial Services is Your Best Bet
            </h3>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              With a $109 trillion market, 8.2% annual growth, and unlimited income potential, 
              there's never been a better time to enter the financial services industry.
            </p>
            <motion.a
              href="https://office.hgicrusade.com/register/ravipaladugu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-12 py-6 rounded-full text-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-2xl"
            >
              🚀 START YOUR FINANCIAL SERVICES JOURNEY
            </motion.a>
            <div className="text-slate-400 mt-4">
              Join the industry with the highest growth and unlimited potential
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustryAnalysis;