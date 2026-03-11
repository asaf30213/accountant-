import React from 'react';
import './Footer.css';

function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>⚖</span> CPA <span className="gold">Pro</span>
            </div>
            <p>משרד ראיית חשבון מקצועי עם מעל 25 שנות ניסיון. שירות אישי, מקצועי ומהיר לכל סוג עסק.</p>
          </div>

          <div className="footer-links">
            <h4>ניווט מהיר</h4>
            <ul>
              <li><button onClick={() => scrollTo('hero')}>ראשי</button></li>
              <li><button onClick={() => scrollTo('about')}>אודות</button></li>
              <li><button onClick={() => scrollTo('services')}>שירותים</button></li>
              <li><button onClick={() => scrollTo('pricing')}>מחירים</button></li>
              <li><button onClick={() => scrollTo('contact')}>צור קשר</button></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>שירותים</h4>
            <ul>
              <li><button onClick={() => scrollTo('services')}>עוסק מורשה</button></li>
              <li><button onClick={() => scrollTo('services')}>עוסק פטור</button></li>
              <li><button onClick={() => scrollTo('services')}>חברה בע"מ</button></li>
              <li><button onClick={() => scrollTo('services')}>דוח שנתי</button></li>
              <li><button onClick={() => scrollTo('services')}>מס שבח</button></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>צור קשר</h4>
            <a href="tel:0525703535">📞 052-570-3535</a>
            <a href="mailto:service@cpa-pro.co.il">✉️ service@cpa-pro.co.il</a>
            <a href="https://wa.me/972525703535" target="_blank" rel="noopener noreferrer">💬 וואטסאפ 24/7</a>
            <p>📍 רח' ז'בוטינסקי, פתח תקוה</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 CPA Pro. כל הזכויות שמורות.</p>
          <p>רישיון מס' 12345 | לשכת רואי החשבון בישראל</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
