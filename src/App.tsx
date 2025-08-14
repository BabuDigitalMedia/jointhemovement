import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import VideoSection from './components/VideoSection';
import IndustryAnalysis from './components/IndustryAnalysis';
import SystemOverview from './components/SystemOverview';
import SuccessStories from './components/SuccessStories';
import FAQ from './components/FAQ';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-900 min-h-screen">
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <VideoSection />
      <IndustryAnalysis />
      <SystemOverview />
      <SuccessStories />
      <FAQ />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;