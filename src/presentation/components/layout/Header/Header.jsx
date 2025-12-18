import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION } from '../../../../core/constants/routes';
import { APP_CONFIG } from '../../../../core/constants/config/app';
import Button from '../../ui/Button/Button';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header header--small">
      <div className="header__container">
        {/* CTA Buttons - Moved to left */}
        <div className="header__actions">
          <Button variant="primary" size="small">
            ابدأ مجاناً
          </Button>
        </div>

        {/* Desktop Navigation - Centered */}
        <nav className="header__nav">
          <ul className="header__nav-list">
            {NAVIGATION.map((item) => (
              <li key={item.id} className="header__nav-item">
                <Link
                  to={item.path}
                  className={`header__nav-link ${
                    location.pathname === item.path ? 'header__nav-link--active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logo - Moved to right */}
        <div className="header__logo">
          <Link to="/" className="header__logo-link">
            <div className="header__logo-icon">✓</div>
            <h1 className="header__logo-text">{APP_CONFIG.NAME}</h1>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="header__mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span className="header__mobile-icon"></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="header__mobile-menu">
          <div className="header__mobile-container">
            <ul className="header__mobile-list">
              {NAVIGATION.map((item) => (
                <li key={item.id} className="header__mobile-item">
                  <Link
                    to={item.path}
                    className={`header__mobile-link ${
                      location.pathname === item.path ? 'header__mobile-link--active' : ''
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="header__mobile-icon">{item.icon}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="header__mobile-actions">
              <Button variant="primary" size="medium" fullWidth>
                ابدأ مجاناً
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;