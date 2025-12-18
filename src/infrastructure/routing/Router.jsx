import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../../presentation/Pages/Home/HomePage';
import FeaturesPage from '../../presentation/Pages/Features/FeaturesPage';
import HowItWorksPage from '../../presentation/Pages/HowItWorks/HowItWorksPage';
import ReviewsPage from '../../presentation/Pages/Reviews/ReviewsPage';

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;