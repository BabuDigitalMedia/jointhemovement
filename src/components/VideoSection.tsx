import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Users, Clock, Award, ExternalLink } from 'lucide-react';

const VideoSection = () => {
  const handleWatchVideo = () => {
    window.open('https://vimeo.com/1097240329', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-32 bg-gradient-to-br from-slate-900 via-orange-900/20 to-red-900/20 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 30% 40%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 70% 60%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 30% 60%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 30% 40%, rgba(251, 146, 60, 0.1) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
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
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            See the{' '}
            <span className="text-orange-400">System</span>{' '}
            in Action
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Watch how our proven system has transformed thousands of lives. 
            This could be your story next.
          </p>
        </motion.div>

        {/* Video Preview Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-16"
        >
          <div className="relative bg-slate-800/50 backdrop-blur-xl border border-orange-500/30 rounded-3xl p-4 hover:border-orange-500/50 transition-all duration-300">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 cursor-pointer group" onClick={handleWatchVideo}>
              {/* Video Thumbnail/Preview */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-32 h-32 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl hover:from-orange-600 hover:to-red-700 transition-all duration-300 group-hover:scale-110"
                  >
                    <Play className="text-white ml-2" size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    🔥 Watch the System Explained
                  </h3>
                  <p className="text-slate-400 text-lg mb-4">
                    See how ordinary people are building extraordinary wealth
                  </p>
                  <div className="flex items-center justify-center space-x-2 text-orange-400">
                    <ExternalLink size={16} />
                    <span className="text-sm">Opens in new window</span>
                  </div>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </motion.div>

        {/* Watch Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              onClick={handleWatchVideo}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-xl flex items-center space-x-2"
            >
              <Play size={20} />
              <span>🎬 WATCH NOW</span>
              <ExternalLink size={16} />
            </motion.button>
            
            <div className="text-slate-400 text-sm">
              • Free to watch • No signup required • 15 minutes
            </div>
          </div>
        </motion.div>

        {/* Video Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl mb-4"
            >
              <Users className="text-orange-400" size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Real Success Stories
            </h3>
            <p className="text-slate-400">
              Hear directly from people who transformed their lives
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl mb-4"
            >
              <Clock className="text-orange-400" size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">
              System Breakdown
            </h3>
            <p className="text-slate-400">
              See exactly how our proven system works
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-orange-500/10 border border-orange-500/30 rounded-2xl mb-4"
            >
              <Award className="text-orange-400" size={28} />
            </motion.div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Proven Results
            </h3>
            <p className="text-slate-400">
              Watch the evidence of our system's effectiveness
            </p>
          </motion.div>
        </div>

        {/* What You'll Learn */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-8 mb-16 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            What You'll Discover in This Video:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">The Financial Industry Opportunity</h4>
                  <p className="text-slate-400 text-sm">Why this is the perfect time to enter the largest industry</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Our Proven System</h4>
                  <p className="text-slate-400 text-sm">Step-by-step breakdown of how it works</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Real Success Stories</h4>
                  <p className="text-slate-400 text-sm">Hear from people who've transformed their lives</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">4</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Training & Support</h4>
                  <p className="text-slate-400 text-sm">Complete system for your success</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">5</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Income Potential</h4>
                  <p className="text-slate-400 text-sm">See the unlimited earning possibilities</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">6</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Next Steps</h4>
                  <p className="text-slate-400 text-sm">How to get started immediately</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-3xl p-8 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-xl text-slate-300 mb-6">
              You've seen the proof. You've heard the stories. Now it's your turn to take action.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                onClick={handleWatchVideo}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-slate-800/50 border border-orange-500/30 text-orange-400 px-6 py-3 rounded-full font-semibold hover:border-orange-500/50 transition-all duration-300 flex items-center space-x-2"
              >
                <Play size={16} />
                <span>Watch Video First</span>
              </motion.button>
              <motion.a
                href="https://office.hgicrusade.com/register/ravipaladugu"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3 rounded-full font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-xl"
              >
                🚀 START YOUR JOURNEY TODAY
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;