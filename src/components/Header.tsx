import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import emblemImg from '@assets/1 4.png';
import wordmarkImg from '@assets/2 4.png';
import './Header.css';

interface HeaderProps {
  onEnquireClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onEnquireClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="header-logo" aria-label="Saboo Foods Home">
          <img src={emblemImg} alt="Saboo Foods emblem" className="logo-emblem" />
          <span className="logo-wordmark-wrap">
            <img src={wordmarkImg} alt="Saboo Foods" className="logo-wordmark" />
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#products" className="nav-link">
            Products
          </a>
          <a href="#our-story" className="nav-link">
            Our story
          </a>
          <a href="#why-saboo" className="nav-link">
            Why Saboo
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-coral header-cta"
            onClick={onEnquireClick}
          >
            <span>Make an enquiry</span>
            <ArrowRight size={14} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <a href="#products" className="mobile-nav-link" onClick={handleNavClick}>
            Products
          </a>
          <a href="#our-story" className="mobile-nav-link" onClick={handleNavClick}>
            Our story
          </a>
          <a href="#why-saboo" className="mobile-nav-link" onClick={handleNavClick}>
            Why Saboo
          </a>
          <a href="#contact" className="mobile-nav-link" onClick={handleNavClick}>
            Contact
          </a>
          <button
            type="button"
            className="btn-coral mobile-cta"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick();
            }}
          >
            <span>Make an enquiry</span>
            <ArrowRight size={14} strokeWidth={2} />
          </button>
        </div>
      )}
    </header>
  );
};
