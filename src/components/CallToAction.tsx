import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, Clock, Users, TrendingUp } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-slate-900 via-orange-900/20 to-red-900/20 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 20%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 80%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 80%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 20%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-6xl mb-6">🔥</div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your{' '}
            <span className="text-orange-400">Financial Freedom</span>{' '}
            Starts NOW
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Stop making excuses. Stop waiting for the "perfect time." 
            The perfect time is NOW. Take action today!
          </p>
        </motion.div>

        {/* Urgency Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center"
          >
            <Clock className="text-red-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Limited Time Offer
            </h3>
            <p className="text-slate-400">
              Special pricing ends soon. Don't miss out!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-6 text-center"
          >
            <Users className="text-orange-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Limited Spots Available
            </h3>
            <p className="text-slate-400">
              We only accept serious applicants ready to succeed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 text-center"
          >
            <TrendingUp className="text-green-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Results Guaranteed
            </h3>
            <p className="text-slate-400">
              Follow the system and see results or get your money back.
            </p>
          </motion.div>
        </div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border-2 border-orange-500/30 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Change Your Life?
            </h3>
            <p className="text-xl text-slate-300 mb-8">
              Join thousands of successful entrepreneurs who took action and transformed their lives.
            </p>
            
            <motion.a
              href="https://office.hgicrusade.com/register/ravipaladugu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-orange-500 to-red-600 text-white px-16 py-8 rounded-full text-2xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-2xl mb-6"
            >
              🚀 JOIN NOW - GET STARTED TODAY
            </motion.a>

            <div className="text-slate-400 text-lg">
              No setup fees • No hidden costs • Results guaranteed
            </div>
          </div>
        </motion.div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.a
            href="tel:6096747817"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 text-center hover:border-orange-500/40 transition-all duration-300"
          >
            <Phone className="text-orange-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Call Now
            </h3>
            <p className="text-orange-400 font-semibold text-lg">
              (609) 674-7817
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Speak directly with our team
            </p>
          </motion.a>

          <motion.a
            href="mailto:solve@growshinefin.com"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 text-center hover:border-orange-500/40 transition-all duration-300"
          >
            <Mail className="text-orange-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Email Us
            </h3>
            <p className="text-orange-400 font-semibold">
              solve@growshinefin.com
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Get answers to your questions
            </p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 text-center hover:border-orange-500/40 transition-all duration-300"
          >
            <MessageCircle className="text-orange-400 mx-auto mb-4" size={32} />
            <h3 className="text-xl font-bold text-white mb-2">
              Send Message
            </h3>
            <p className="text-orange-400 font-semibold text-lg">
              DM "FIRE"
            </p>
            <p className="text-slate-400 text-sm mt-2">
              Get instant access to our system
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 text-lg mb-4">
            Don't let another day pass living someone else's dream.
          </p>
          <p className="text-orange-400 font-bold text-2xl">
            🔥 Your time is NOW! Take action TODAY! 🔥
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;