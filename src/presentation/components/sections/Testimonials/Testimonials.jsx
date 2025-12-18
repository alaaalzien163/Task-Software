import React from 'react';
import { TESTIMONIALS } from '../../../../core/constants/content/testimonials';
import { ReviewModel } from '../../../../domain/models/review.model';
import Card from '../../ui/Card/Card';
import Button from '../../ui/Button/Button';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = ReviewModel.createList(TESTIMONIALS);
  const stats = [
    { number: '99+', label: 'مستخدم نشط' },
    { number: '4.5/5', label: 'تقييم المتجر' },
    { number: '90%', label: 'رضا العملاء' },
    { number: '50+', label: 'شركة راضية' }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">
        <div className="testimonials__header">
          <h2 className="testimonials__title">آراء عملائنا</h2>
          <p className="testimonials__subtitle">
            انضم إلى مجموعة من الفرق الراضية عن خدماتنا
          </p>
        </div>
        
        {/* Statistics */}
        <div className="testimonials__stats">
          {stats.map((stat, index) => (
            <div key={index} className="testimonials__stat">
              <h3 className="testimonials__stat-number">{stat.number}</h3>
              <p className="testimonials__stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
        
        {/* Reviews Grid */}
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="testimonials__card"
              hoverable
              padding="large"
            >
              <div className="testimonials__card-stars">
                {testimonial.getStars()}
              </div>
              
              <p className="testimonials__card-text">
                "{testimonial.review}"
              </p>
              
              <div className="testimonials__card-author">
                <div className="testimonials__card-avatar">
                  {testimonial.getInitials()}
                </div>
                <div className="testimonials__card-info">
                  <h4 className="testimonials__card-name">{testimonial.name}</h4>
                  <p className="testimonials__card-role">{testimonial.role}</p>
                  <p className="testimonials__card-company">{testimonial.company}</p>
                  <p className="testimonials__card-date">{testimonial.date}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* CTA */}
        <div className="testimonials__cta">
          <h3 className="testimonials__cta-title">كن التقييم التالي</h3>
          <p className="testimonials__cta-description">
            انضم إلى مجتمعنا من المستخدمين السعداء وشاركنا تجربتك
          </p>
          <div className="testimonials__cta-actions">
            <Button variant="primary" size="large">
              ابدأ التجربة المجانية
            </Button>
            <Button variant="outline" size="large">
              اقرأ المزيد من الآراء
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;