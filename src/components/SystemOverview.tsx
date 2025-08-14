import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, TrendingUp, Award, CheckCircle, Play, Calendar, Zap } from 'lucide-react';

const systemSteps = [
  {
    step: '01',
    title: 'Learn the System',
    description: 'Master our proven business model through comprehensive training modules.',
    icon: BookOpen,
    features: ['Video training library', 'Step-by-step guides', 'Live workshops', 'Interactive learning']
  },
  {
    step: '02',
    title: 'Get Mentored',
    description: 'Work directly with successful entrepreneurs who will guide your journey.',
    icon: Users,
    features: ['1-on-1 coaching calls', 'Group mentorship', 'Success accountability', 'Weekly support calls']
  },
  {
    step: '03',
    title: 'Build & Scale',
    description: 'Implement the system and scale your business to generate consistent profits.',
    icon: TrendingUp,
    features: ['Business implementation', 'Scaling strategies', 'Profit optimization', 'Growth tracking']
  },
  {
    step: '04',
    title: 'Lead Others',
    description: 'Become a leader in the community and help others achieve their dreams.',
    icon: Award,
    features: ['Leadership development', 'Team building', 'Legacy creation', 'Mentor training']
  }
];

const trainingFeatures = [
  {
    icon: Play,
    title: 'Complete Training Library',
    description: 'Access hundreds of training videos covering every aspect of the business system.',
    highlight: '200+ Videos'
  },
  {
    icon: Users,
    title: 'Live Coaching & Support',
    description: 'Weekly group coaching calls with successful mentors to answer your questions.',
    highlight: 'Weekly Calls'
  },
  {
    icon: Calendar,
    title: 'Structured Program',
    description: 'Follow our proven 12-week program designed for maximum success.',
    highlight: '12-Week System'
  },
  {
    icon: Award,
    title: 'Certification Process',
    description: 'Earn official certification as you progress through each level of the system.',
    highlight: 'Get Certified'
  }
];

const SystemOverview = () => {
  return (
    <section id="system" className="py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our{' '}
            <span className="text-orange-400">Proven</span>{' '}
            4-Step System
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            This isn't theory. This is a battle-tested system that has created 
            financial freedom for thousands of entrepreneurs worldwide.
          </p>
        </motion.div>

        {/* System Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {systemSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 hover:border-orange-500/40 transition-all duration-300">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {step.step}
                </div>

                <div className="flex items-start space-x-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="flex-shrink-0 w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center"
                  >
                    <step.icon className="text-orange-400" size={28} />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="space-y-3">
                      {step.features.map((feature, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.2 + featureIndex * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <CheckCircle className="text-orange-400 flex-shrink-0" size={16} />
                          <span className="text-slate-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Training & Support Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white mb-12 text-center">
            Complete Training & Support System
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainingFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-orange-500/10 border border-orange-500/30 rounded-2xl mb-6"
                >
                  <feature.icon className="text-orange-400" size={32} />
                </motion.div>
                <div className="text-orange-400 font-bold text-sm mb-2 uppercase tracking-wide">
                  {feature.highlight}
                </div>
                <h4 className="text-xl font-semibold text-white mb-4">
                  {feature.title}
                </h4>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl p-12 max-w-4xl mx-auto">
            <div className="text-6xl mb-6">🎯</div>
            <h3 className="text-4xl font-bold text-white mb-6">
              No Experience? No Problem!
            </h3>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Our system works for complete beginners. All you need is the hunger 
              to succeed and the commitment to follow through. We provide everything else.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-800/50 rounded-2xl p-4">
                <Zap className="text-orange-400 mx-auto mb-2" size={24} />
                <div className="text-white font-semibold">Fast Start</div>
                <div className="text-slate-400 text-sm">Begin earning in weeks</div>
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-4">
                <Users className="text-orange-400 mx-auto mb-2" size={24} />
                <div className="text-white font-semibold">Full Support</div>
                <div className="text-slate-400 text-sm">Never go it alone</div>
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-4">
                <Award className="text-orange-400 mx-auto mb-2" size={24} />
                <div className="text-white font-semibold">Proven Results</div>
                <div className="text-slate-400 text-sm">Thousands of success stories</div>
              </div>
            </div>
            <div className="text-orange-400 font-bold text-lg">
              🔥 Ready to get started? The only requirement is HUNGER! 🔥
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SystemOverview;