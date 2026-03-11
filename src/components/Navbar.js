import React, { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => scrollTo('hero')}>
          <span className="logo-icon">⚖</span>
          <span className="logo-text">CPA <span className="logo-accent">Pro</span></span>
        </div>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollTo('about')}>אודות</button>
          <button onClick={() => scrollTo('services')}>שירותים</button>
          <button onClick={() => scrollTo('pricing')}>מחירים</button>
          <button onClick={() => scrollTo('contact')} className="nav-cta">צור קשר</button>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="תפריט">
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
