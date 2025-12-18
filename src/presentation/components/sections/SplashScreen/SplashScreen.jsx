import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate the total duration in milliseconds (5000ms = 5 seconds)
    const totalDuration = 5000;
    const interval = 50; // Update interval in ms
    const totalSteps = totalDuration / interval;
    const increment = 100 / totalSteps;

    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + increment;
        if (newProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            onFinish();
          }, 300);
          return 100;
        }
        return newProgress;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div className="splash-screen">
      <div className="splash-content">
        {/* Logo Animation */}
        <div className="logo-animation">
          <div className="logo-circle">
            <div className="logo-inner">
              <span className="checkmark">✓</span>
            </div>
          </div>
          <div className="pulse-ring"></div>
          <div className="pulse-ring delay-1"></div>
          <div className="pulse-ring delay-2"></div>
        </div>

        {/* Title - Always visible */}
        <h1 className="splash-title">Task Management Software</h1>

        {/* Welcome Message */}
        <p className="splash-subtitle">ننظم عملك.. تحقق أهدافك</p>

        {/* Progress Bar */}
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }}
          ></div>
          <span className="progress-text">{Math.min(100, Math.round(progress))}%</span>
        </div>

        {/* Loading Messages */}
        {/*<div className="loading-messages">
          <p className="loading-text">
            {progress < 30 && "جاري تهيئة النظام..."}
            {progress >= 30 && progress < 60 && "جاري تحميل المميزات..."}
            {progress >= 60 && progress < 90 && "جاري إعداد لوحة التحكم..."}
            {progress >= 90 && "جاهز للبدء!"}
          </p>
        </div>*/}
      </div>

      {/* Background Animation */}
      <div className="splash-background">
        <div className="floating-task task1">📋</div>
        <div className="floating-task task2">✅</div>
        <div className="floating-task task3">📅</div>
        <div className="floating-task task4">👥</div>
        <div className="floating-task task5">📊</div>
      </div>
    </div>
  );
};

export default SplashScreen;