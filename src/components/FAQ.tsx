import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Users, Briefcase, Heart, Flame } from 'lucide-react';

const faqData = [
  {
    category: 'Getting Started',
    icon: Flame,
    questions: [
      {
        question: 'Do I need experience in financial services?',
        answer: 'Absolutely not! Our system is designed for complete beginners. We provide comprehensive training, mentorship, and ongoing support. All you need is the hunger to succeed and commitment to follow our proven system.'
      },
      {
        question: 'How much time do I need to invest?',
        answer: 'You can start part-time with just 10-15 hours per week. Many of our successful entrepreneurs began while keeping their day jobs. As your business grows, you can transition to full-time and scale as big as you want.'
      },
      {
        question: 'What are the startup costs?',
        answer: 'Our business model requires minimal startup investment compared to traditional businesses. No inventory, no storefront, no employees to start. We focus on building your skills and client base first.'
      },
      {
        question: 'Is this a pyramid scheme or MLM?',
        answer: 'No! This is a legitimate financial services business. You earn money by helping families with real financial products - life insurance, retirement planning, investments. You get paid for actual services provided to real clients.'
      }
    ]
  },
  {
    category: 'Perfect For',
    icon: Users,
    questions: [
      {
        question: 'Tech, Healthcare, or Retail Workers Who Want More',
        answer: 'Tired of being capped by your salary? Our system allows you to leverage your professional skills while building unlimited income potential. Many of our top earners came from these industries and now earn 2-3x their previous salaries.'
      },
      {
        question: 'Moms & Dads Seeking Flexibility & Income',
        answer: 'Perfect for parents who want to be present for their families while building financial security. Work from home, set your own schedule, and create a legacy for your children. Many of our parent entrepreneurs earn more than they ever did in corporate jobs.'
      },
      {
        question: 'Young Professionals with Dreams Bigger Than Cubicles',
        answer: 'If you\'re ambitious and refuse to settle for mediocrity, this is for you. Build your own empire instead of building someone else\'s. Our youngest successful entrepreneurs are in their 20s, earning six figures within their first year.'
      },
      {
        question: 'Anyone Who Relates to "Main Jhukega Nahi…" 🔥',
        answer: 'If you have that fire in your belly and refuse to give up on your dreams, you\'re exactly who we\'re looking for. This business rewards persistence, ambition, and the refusal to settle. Your determination is your biggest asset here.'
      }
    ]
  },
  {
    category: 'Business & Income',
    icon: Briefcase,
    questions: [
      {
        question: 'How much can I realistically earn?',
        answer: 'Income varies based on effort and commitment. Our part-time entrepreneurs typically earn $3K-8K monthly within 6-12 months. Full-time committed individuals often reach $10K-25K+ monthly. Top performers earn six figures annually. Your income is truly unlimited.'
      },
      {
        question: 'How quickly can I see results?',
        answer: 'With our fast-start system, many people see their first commission within 2-4 weeks. Consistent monthly income typically develops within 3-6 months. Remember, this is building a real business - it takes commitment but the rewards are worth it.'
      },
      {
        question: 'What kind of support do I get?',
        answer: 'Complete support system: comprehensive training library, weekly coaching calls, 1-on-1 mentorship, marketing materials, lead generation systems, and a community of successful entrepreneurs. You\'re never alone in this journey.'
      },
      {
        question: 'Can I do this while keeping my current job?',
        answer: 'Yes! Most of our entrepreneurs start part-time. Our flexible system allows you to build your business around your current schedule. Many transition to full-time once their business income exceeds their job income.'
      }
    ]
  },
  {
    category: 'Training & Support',
    icon: Heart,
    questions: [
      {
        question: 'What does the training include?',
        answer: 'Comprehensive business training: financial products knowledge, sales techniques, client relationship building, marketing strategies, compliance training, and leadership development. Plus ongoing education to keep you current with industry changes.'
      },
      {
        question: 'Do I need to be licensed?',
        answer: 'Yes, you\'ll need appropriate licenses to sell financial products. Don\'t worry - we guide you through the entire licensing process, provide study materials, and support you until you\'re fully licensed and ready to succeed.'
      },
      {
        question: 'What if I\'m not good at sales?',
        answer: 'We don\'t teach "sales" - we teach how to help families solve real financial problems. When you genuinely help people protect their families and build wealth, the business naturally follows. Our system focuses on education and relationship building, not pushy sales tactics.'
      },
      {
        question: 'Is there ongoing mentorship?',
        answer: 'Absolutely! You\'ll be paired with successful mentors who will guide your journey. Regular coaching calls, strategy sessions, and ongoing support ensure you stay on track and continue growing your business.'
      }
    ]
  }
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 bg-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Got{' '}
            <span className="text-orange-400">Questions?</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We've answered the most common questions about joining our movement. 
            Still have questions? We're here to help!
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {faqData.map((category, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveCategory(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                  : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <category.icon size={20} />
              <span>{category.category}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Content */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-4">
            {faqData[activeCategory].questions.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-xl border border-orange-500/20 rounded-2xl overflow-hidden hover:border-orange-500/40 transition-all duration-300"
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-slate-800/30 transition-colors duration-300"
                >
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openQuestion === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    {openQuestion === index ? (
                      <Minus className="text-orange-400" size={24} />
                    ) : (
                      <Plus className="text-orange-400" size={24} />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openQuestion === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6">
                        <p className="text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Still Have Questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl p-8 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-xl text-slate-300 mb-6">
              Don't let questions hold you back from your dreams. 
              Get personalized answers from our team.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="tel:6096747817"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-full font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-xl"
              >
                📞 Call (609) 674-7817
              </motion.a>
              <motion.a
                href="mailto:solve@growshinefin.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-orange-500 text-orange-400 px-8 py-4 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all duration-300"
              >
                ✉️ Email Your Questions
              </motion.a>
            </div>
            <div className="text-slate-400 mt-4 text-sm">
              Or DM "FIRE" for instant answers to your questions
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;