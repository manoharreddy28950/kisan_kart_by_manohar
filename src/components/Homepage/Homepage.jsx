import React from 'react';
import Navbar from '../Navbar/Navbar';
import Hero from './Hero';
import Features from './Features';
import Categories from './Categories';
import HowItWorks from './HowItWorks';
import Footer from './Footer';

function Homepage() {
  return (
    <div className="bg-white text-gray-800">
      <Navbar />
      <Hero />
      <Features />
      <Categories />
      <HowItWorks />
      <Footer />
    </div>
  );
}

export default Homepage;