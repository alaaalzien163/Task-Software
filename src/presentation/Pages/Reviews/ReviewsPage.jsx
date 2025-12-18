import React from 'react';
import Header from '../../components/layout/Header/Header';
import Footer from '../../components/layout/Footer/Footer';
import './ReviewsPage.css';

const ReviewsPage = () => {
  return (
    <div className="reviews-page">
      <Header />
      <main className="reviews-page__main">
        <div className="reviews-page__hero">
          <h1>آراء عملائنا</h1>
          <p>انضم إلى الآلاف من الفرق الراضية عن خدماتنا</p>
        </div>
        
        <div className="reviews-page__content">
          <h2>تقييمات المستخدمين</h2>
          <p>سيتم إضافة محتوى الصفحة هنا قريباً...</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReviewsPage;