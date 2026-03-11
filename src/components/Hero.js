import React from 'react';
import './Hero.css';

const stats = [
  { num: '2,000+', label: 'לקוחות מרוצים' },
  { num: '25+', label: 'שנות ניסיון' },
  { num: '98%', label: 'שביעות רצון' },
  { num: "15 דק'", label: 'זמן מענה' },
];

const badges = [
  '✓ פתיחת תיק בחינם',
  '✓ ייעוץ ראשון ללא עלות',
  '✓ ללא התחייבות',
];

function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-orb orb-1"></div>
        <div className="hero-orb orb-2"></div>
        <div className="hero-orb orb-3"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="hero-container">
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            מעל 25 שנות ניסיון מקצועי בישראל
          </div>

          <h1 className="hero-title">
            ראיית חשבון<br />
            <span className="hero-title-accent">שמכניסה לך כסף לכיס</span>
          </h1>

          <p className="hero-desc">
            ייעוץ מס חכם, הנהלת חשבונות מדויקת ותכנון פיננסי מקצועי —
            כדי שתשלם פחות מס ותתמקד בעסק שלך.
          </p>

          <div className="hero-trust">
            {badges.map((b, i) => (
              <span key={i} className="trust-item">{b}</span>
            ))}
          </div>

          <div className="hero-actions">
            <button className="btn-primary hero-cta" onClick={() => scrollTo('contact')}>
              ייעוץ חינם עכשיו
              <span className="cta-arrow">&#8592;</span>
            </button>
            <button className="btn-outline" onClick={() => scrollTo('services')}>
              הצג שירותים
            </button>
          </div>
        </div>

        <div className="hero-stats-card">
          <div className="stats-card-header">
            <span className="stats-card-icon">📊</span>
            <span>הנתונים שלנו</span>
          </div>
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="stats-card-footer">
            <span className="green-dot"></span>
            זמינים עכשיו לשיחה
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={() => scrollTo('about')}>
        <div className="scroll-wheel"></div>
      </div>
    </section>
  );
}

export default Hero;
