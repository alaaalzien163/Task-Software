import React from 'react';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import './FeaturesPage.css';

const FeaturesPage = () => {
  return (
    <div className="features-page">
      <Header />
      <main className="features-page__main">
        <div className="features-page__hero">
          <h1>مميزات TaskMaster</h1>
          <p>اكتشف جميع الأدوات والمميزات التي تجعل فريقك أكثر إنتاجية</p>
        </div>
        
        <div className="features-page__content">
          <h2>المميزات الشاملة</h2>
          <p>سيتم إضافة محتوى الصفحة هنا قريباً...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;