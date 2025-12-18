import React from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../../../../core/constants/config/app';
import { FOOTER_LINKS } from '../../../../core/constants/routes';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Main Footer */}
        <div className="footer__main">
          {/* Company Info */}
          <div className="footer__info">
            <div className="footer__logo">
              <div className="footer__logo-icon">✓</div>
              <h3 className="footer__logo-text">{APP_CONFIG.NAME}</h3>
            </div>
            <p className="footer__description">
              {APP_CONFIG.DESCRIPTION}
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <span>𝕏</span>
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <span>in</span>
              </a>
              <a href="#" className="footer__social-link" aria-label="Facebook">
                <span>f</span>
              </a>
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <span>📷</span>
              </a>
            </div>
          </div>

          {/* Links Sections */}
          <div className="footer__links">
            <div className="footer__links-section">
              <h4 className="footer__links-title">المنتج</h4>
              <ul className="footer__links-list">
                {FOOTER_LINKS.PRODUCT.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__links-section">
              <h4 className="footer__links-title">الشركة</h4>
              <ul className="footer__links-list">
                {FOOTER_LINKS.COMPANY.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__links-section">
              <h4 className="footer__links-title">القانوني</h4>
              <ul className="footer__links-list">
                {FOOTER_LINKS.LEGAL.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        {/* <div className="footer__newsletter">
          <h4 className="footer__newsletter-title">اشترك في نشرتنا</h4>
          <p className="footer__newsletter-description">
            اشترك للحصول على آخر التحديثات والمميزات الجديدة
          </p>
          <form className="footer__newsletter-form">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="footer__newsletter-input"
              required
            />
            <button type="submit" className="footer__newsletter-button">
              اشترك
            </button>
          </form>
        </div> */}

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} {APP_CONFIG.NAME}. جميع الحقوق محفوظة.
          </p>
          <div className="footer__bottom-links">
            <Link to="/privacy" className="footer__bottom-link">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="footer__bottom-link">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;