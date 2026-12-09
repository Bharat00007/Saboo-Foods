import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import emblemImg from '@assets/1 4.png';
import wordmarkImg from '@assets/2 4.png';
import './Header.css';

interface HeaderProps {
  currentPath: string;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateOurStory: () => void;
  onEnquireClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigateHome,
  onNavigateOurStory,
  onEnquireClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const isOurStoryActive = currentPath === '/our-story';
  const isHomeActive = currentPath === '/';

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleHomeLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const handleOurStoryLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigateOurStory();
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="/"
          className="header-logo"
          aria-label="Saboo Foods Home"
          onClick={(e) => handleHomeLink(e)}
        >
          <img src={emblemImg} alt="Saboo Foods emblem" className="logo-emblem" />
          <span className="logo-wordmark-wrap">
            <img src={wordmarkImg} alt="Saboo Foods" className="logo-wordmark" />
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a
            href="/#products"
            className="nav-link"
            onClick={(e) => handleHomeLink(e, 'products')}
          >
            Products
          </a>
          <a
            href="/our-story"
            className={`nav-link ${isOurStoryActive ? 'is-active' : ''}`}
            aria-current={isOurStoryActive ? 'page' : undefined}
            onClick={handleOurStoryLink}
          >
            Our story
          </a>
          <a
            href="/#why-saboo"
            className="nav-link"
            onClick={(e) => handleHomeLink(e, 'why-saboo')}
          >
            Why Saboo
          </a>
          <a
            href="/#contact"
            className="nav-link"
            onClick={(e) => handleHomeLink(e, 'contact')}
          >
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
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <a
              href="/"
              className={`mobile-nav-link ${isHomeActive ? 'is-active' : ''}`}
              aria-current={isHomeActive ? 'page' : undefined}
              onClick={(e) => handleHomeLink(e)}
            >
              Home
            </a>
            <a
              href="/#products"
              className="mobile-nav-link"
              onClick={(e) => handleHomeLink(e, 'products')}
            >
              Products
            </a>
            <a
              href="/our-story"
              className={`mobile-nav-link ${isOurStoryActive ? 'is-active' : ''}`}
              aria-current={isOurStoryActive ? 'page' : undefined}
              onClick={handleOurStoryLink}
            >
              Our story
            </a>
            <a
              href="/#why-saboo"
              className="mobile-nav-link"
              onClick={(e) => handleHomeLink(e, 'why-saboo')}
            >
              Why Saboo
            </a>
            <a
              href="/#contact"
              className="mobile-nav-link"
              onClick={(e) => handleHomeLink(e, 'contact')}
            >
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
          </nav>
        </>
      )}
    </header>
  );
};
