import React from 'react';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import './HowItWorksPage.css';

const HowItWorksPage = () => {
  return (
    <div className="how-it-works-page">
      <Header />
      <main className="how-it-works-page__main">
        <div className="how-it-works-page__hero">
          <h1>كيف تعمل TaskMaster</h1>
          <p>ابدأ رحلتك في 4 خطوات بسيطة</p>
        </div>
        
        <div className="how-it-works-page__content">
          <h2>خطوات الاستخدام</h2>
          <p>سيتم إضافة محتوى الصفحة هنا قريباً...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;