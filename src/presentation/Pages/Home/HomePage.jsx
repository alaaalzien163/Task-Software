import React from 'react';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import HeroSection from '../../components/sections/Hero/HeroSection';
import FeaturesSection from '../../components/sections/Features/FeaturesSection';
import HowItWorks from '../../components/sections/HowItWorks/HowItWorks';
import Testimonials from '../../components/sections/Testimonials/Testimonials';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;