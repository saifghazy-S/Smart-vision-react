import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="container nav-flex">
        <a href="#hero" className="logo" onClick={handleLinkClick}>
          Smart <span className="cyan">Vision</span>
        </a>
        <nav className={mobileMenuOpen ? 'active' : ''}>
          <ul>
            <li><a href="#about" onClick={handleLinkClick}>About</a></li>
            <li><a href="#team" onClick={handleLinkClick}>Team</a></li>
            <li><a href="#portfolio" onClick={handleLinkClick}>Portfolio</a></li>
            <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
          </ul>
        </nav>
        <div className="nav-actions">
          <a href="#contact" className="btn-top-right">Get Started</a>
          <button 
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} 
            aria-label="Toggle menu"
            onClick={toggleMobileMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
