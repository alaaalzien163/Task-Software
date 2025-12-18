import React from 'react';
import { STEPS } from '../../../../core/constants/content/steps';
import { StepModel } from '../../../../domain/models/step.model';
import Button from '../../ui/Button/Button';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = StepModel.createList(STEPS);

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-it-works__container">
        <div className="how-it-works__header">
          <h2 className="how-it-works__title">كيف تعمل TaskMaster</h2>
          <p className="how-it-works__subtitle">
            ابدأ رحلتك في 4 خطوات بسيطة
          </p>
        </div>
        
        <div className="how-it-works__steps">
          {steps.map((step, index) => (
            <div key={step.id} className="how-it-works__step">
              <div className="how-it-works__step-header">
                <div className="how-it-works__step-number">{step.number}</div>
                <div className="how-it-works__step-icon">{step.icon}</div>
              </div>
              
              <div className="how-it-works__step-content">
                <h3 className="how-it-works__step-title">{step.title}</h3>
                <p className="how-it-works__step-description">{step.description}</p>
                
                <ul className="how-it-works__step-details">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="how-it-works__step-detail">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              
              {index < steps.length - 1 && (
                <div className="how-it-works__step-connector">
                  <div className="how-it-works__step-line"></div>
                  <div className="how-it-works__step-arrow">↓</div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="how-it-works__cta">
          <h3 className="how-it-works__cta-title">مستعد للبدء؟</h3>
          <p className="how-it-works__cta-description">
            انضم إلى الآلاف من الفرق التي تستخدم TaskMaster لتحسين إنتاجيتها
          </p>
          <div className="how-it-works__cta-actions">
            <Button variant="primary" size="large">
              ابدأ التجربة المجانية
            </Button>
            <Button variant="outline" size="large">
              حجز عرض توضيحي
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;