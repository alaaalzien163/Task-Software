import React, { useState } from 'react';
import SplashScreen from './presentation/components/sections/SplashScreen/SplashScreen';
import AppRouter from './infrastructure/routing/Router';
import './presentation/styles/global/global.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
    document.body.classList.remove('no-scroll');
  };

  if (showSplash) {
    document.body.classList.add('no-scroll');
  }

  return (
    <div className="app">
      {showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} duration={7000} />
      ) : (
        <AppRouter />
      )}
    </div>
  );
}

export default App;