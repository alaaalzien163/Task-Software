import React from 'react';
import { FEATURES } from '../../../../core/constants/content/features';
import { FeatureModel } from '../../../../domain/models/feature.model';
import Card from '../../ui/Card/Card';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const features = FeatureModel.createList(FEATURES);

  return (
    <section className="features" id="features">
      <div className="features__container">
        <div className="features__header">
          <h2 className="features__title">مميزات TaskMaster</h2>
          <p className="features__subtitle">
            اكتشف جميع الأدوات والمميزات التي تجعل فريقك أكثر إنتاجية
          </p>
        </div>
        
        <div className="features__grid">
          {features.map((feature) => (
            <Card 
              key={feature.id} 
              className={`features__card features__card--${feature.color}`}
              hoverable
              padding="large"
            >
              <div className="features__card-icon">
                {feature.icon}
              </div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-description">{feature.description}</p>
              
              <ul className="features__card-details">
                {feature.details.map((detail, index) => (
                  <li key={index} className="features__card-detail">
                    <span className="features__card-check">✓</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;