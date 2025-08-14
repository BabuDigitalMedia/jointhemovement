import React from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, DollarSign } from 'lucide-react';

const successStories = [
  {
    name: 'Priya Sharma',
    role: 'Former Software Engineer',
    location: 'San Francisco, CA',
    income: '$18K/month',
    timeframe: '8 months',
    story: 'I was earning $120K at Google but had no time for family. This system gave me financial freedom and work-life balance I never had in tech.',
    avatar: '👩‍💻',
    rating: 5
  },
  {
    name: 'Rajesh Patel',
    role: 'Ex-Investment Banker',
    location: 'New York, NY',
    income: '$25K/month',
    timeframe: '6 months',
    story: 'Wall Street was killing my soul. 80-hour weeks for someone else\'s profit. Now I help Indian families in America secure their financial future.',
    avatar: '👨‍💼',
    rating: 5
  },
  {
    name: 'Anita Kumar',
    role: 'Former Doctor',
    location: 'Houston, TX',
    income: '$22K/month',
    timeframe: '10 months',
    story: 'Medical practice was stressful and insurance companies controlled everything. This business gave me true independence and unlimited income potential.',
    avatar: '👩‍⚕️',
    rating: 5
  },
  {
    name: 'Vikram Singh',
    role: 'Ex-Consultant',
    location: 'Chicago, IL',
    timeframe: '7 months',
    income: '$20K/month',
    story: 'Consulting meant constant travel and being away from my kids. Now I work from home and make more money while being present for my family.',
    avatar: '👨‍💼',
    rating: 5
  },
  {
    name: 'Deepika Reddy',
    role: 'Former Pharmacist',
    location: 'Atlanta, GA',
    income: '$16K/month',
    timeframe: '9 months',
    story: 'Pharmacy was stable but capped income. This system taught me how to build wealth in the financial industry while helping other immigrant families.',
    avatar: '👩‍💊',
    rating: 5
  },
  {
    name: 'Amit Gupta',
    role: 'Ex-Data Scientist',
    location: 'Seattle, WA',
    income: '$19K/month',
    timeframe: '8 months',
    story: 'Tech layoffs made me realize job security is a myth. This business gave me real security and the ability to control my financial destiny.',
    avatar: '👨‍💻',
    rating: 5
  }
];

const SuccessStories = () => {
  return (
    <section id="success" className="py-32 bg-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Real People,{' '}
            <span className="text-orange-400">Real Results</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            These aren't actors or fake testimonials. These are real Indian-Americans who 
            took action and transformed their lives with our proven system.
          </p>
        </motion.div>

        {/* Success Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {successStories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-900/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-6 hover:border-orange-500/40 transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(story.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-orange-400 fill-current" />
                ))}
              </div>

              {/* Income Highlight */}
              <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-2xl p-4 mb-6 text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">
                  {story.income}
                </div>
                <div className="text-slate-400 text-sm">
                  in just {story.timeframe}
                </div>
              </div>

              {/* Story */}
              <p className="text-slate-300 mb-6 leading-relaxed italic">
                "{story.story}"
              </p>

              {/* Profile */}
              <div className="flex items-center space-x-3">
                <div className="text-3xl">{story.avatar}</div>
                <div>
                  <div className="text-white font-semibold">
                    {story.name}
                  </div>
                  <div className="text-slate-400 text-sm">
                    {story.role}
                  </div>
                  <div className="text-orange-400 text-xs">
                    📍 {story.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Join the Success Stories
            </h3>
            <p className="text-slate-300 text-lg">
              These results are typical when you follow our proven system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">
                $15K+
              </div>
              <div className="text-slate-300">
                Average Monthly Income
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">
                6-12
              </div>
              <div className="text-slate-300">
                Months to Success
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">
                800+
              </div>
              <div className="text-slate-300">
                Indian-American Success Stories
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessStories;