import React from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../../../core/constants/config/app';
import Button from '../../ui/Button/Button';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__container">
        {/* Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-text">منصة #1 في إدارة المهام للفرق البرمجية</span>
          </div>
          
          <h1 className="hero__title">
            أدر <span className="hero__highlight">مهامك</span> بكل
            <br />
            <span className="hero__highlight">سهولة</span> و<span className="hero__highlight">كفاءة</span>
          </h1>
          
          <p className="hero__description">
            {APP_CONFIG.DESCRIPTION}
            <br />
            حوّل أفكارك إلى مهام، والمهام إلى إنجازات حقيقية.
          </p>
          
          <div className="hero__actions">
            <Button variant="primary" size="large">
              ابدأ مجاناً
            </Button>
            <Button variant="outline" size="large">
              <span className="hero__action-icon">▶</span>
              شاهد العرض التوضيحي
            </Button>
          </div>
          
          <div className="hero__stats">
            {/* <div className="hero__stat">
              <span className="hero__stat-number">10,000+</span>
              <span className="hero__stat-label">مهمة منجزة</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">500+</span>
              <span className="hero__stat-label">فريق راضٍ</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-number">99%</span>
              <span className="hero__stat-label">رضا العملاء</span>
            </div> */}
          </div>
        </div>
        
        {/* Visual */}
        <div className="hero__visual">
          <div className="hero__dashboard">
            {/* Dashboard Preview Animation */}
            <div className="hero__dashboard-card hero__dashboard-card--primary">
              <div className="hero__dashboard-header">
                <div className="hero__dashboard-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="hero__dashboard-content">
                <div className="hero__dashboard-item hero__dashboard-item--completed">
                  <span>✓</span>
                  <span>تصميم واجهة المستخدم</span>
                </div>
                <div className="hero__dashboard-item hero__dashboard-item--progress">
                  <span>✓</span>
                  <span>تطوير نظام المهام</span>
                </div>
                <div className="hero__dashboard-item hero__dashboard-item--pending">
                  <span>○</span>
                  <span>كتابة التوثيق</span>
                </div>
              </div>
            </div>
            
            <div className="hero__dashboard-card hero__dashboard-card--secondary">
              <div className="hero__dashboard-chart">
                <div className="hero__chart-circle">
                  <span>65%</span>
                </div>
                <p>معدل الإنجاز</p>
              </div>
            </div>
            
            <div className="hero__dashboard-card hero__dashboard-card--floating">
              <span>📅</span>
              <span>30 ديسمبر</span>
            </div>
            
            <div className="hero__dashboard-notification">
              <span>🔔</span>
              <div className="hero__notification-dot"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel"></div>
        </div>
        <span>مرر للأسفل</span>
      </div>
      
      {/* Background Elements */}
      <div className="hero__background">
        <div className="hero__circle hero__circle--1"></div>
        <div className="hero__circle hero__circle--2"></div>
        <div className="hero__circle hero__circle--3"></div>
        <div className="hero__grid"></div>
      </div>
    </section>
  );
};

export default HeroSection;
