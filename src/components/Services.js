import React, { useEffect, useRef, useState } from 'react';
import './Services.css';

const services = [
  {
    icon: '🏪',
    title: 'עוסק מורשה',
    desc: 'ניהול מלא של הנהלת חשבונות לעוסק מורשה כולל דיווחי מע"מ, מקדמות מס הכנסה וביטוח לאומי.',
    tags: ['מע"מ', 'מס הכנסה', 'ביטוח לאומי'],
  },
  {
    icon: '💼',
    title: 'עוסק פטור / זעיר',
    desc: 'פתרון חשבונאי מלא לעצמאים עם מחזור נמוך. ניהול פשוט, מהיר וחסכוני.',
    tags: ['דיווח שנתי', 'ביטוח לאומי', 'ייעוץ מס'],
  },
  {
    icon: '🏢',
    title: 'חברות בע"מ',
    desc: 'שירות מקיף לחברות פרטיות הכולל הנהלת חשבונות, דוחות כספיים ושומות מס.',
    tags: ['מאזן', 'דוחות כספיים', 'שומות'],
  },
  {
    icon: '📋',
    title: 'דוח שנתי',
    desc: 'הגשת דוח שנתי מקצועי לרשות המיסים תוך ניצול מקסימלי של הניכויים המותרים בחוק.',
    tags: ['רשות המיסים', 'ניכויים', 'החזרי מס'],
  },
  {
    icon: '🏠',
    title: 'מס שבח',
    desc: 'טיפול בהחזרי מס שבח ומיסוי מקרקעין — נגיש, מהיר ועם מקסימום החזר.',
    tags: ['מקרקעין', 'החזר מס', 'ייעוץ'],
  },
  {
    icon: '👥',
    title: 'שכר ומשאבי אנוש',
    desc: 'ניהול שכר מלא, הפקת תלושים, דיווח לרשויות ובניית מדיניות שכר לעסקך.',
    tags: ['תלושי שכר', 'ביטוח לאומי', 'מס הכנסה'],
  },
  {
    icon: '🛵',
    title: 'חשבונאות לשליחים (WOLT)',
    desc: 'שירות ייעודי לשליחי וולט ופלטפורמות דומות — ניהול הכנסות, ניכויים והגשת דוח.',
    tags: ['עצמאי', 'WOLT', 'דוח שנתי'],
  },
  {
    icon: '⚖️',
    title: 'בעלי מקצועות חופשיים',
    desc: 'ייעוץ מס מותאם לעורכי דין, רופאים, מהנדסים ובעלי מקצועות חופשיים.',
    tags: ['מקצועות חופשיים', 'ייעוץ', 'תכנון מס'],
  },
];

function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll('.reveal');
    els?.forEach(e => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services" ref={ref}>
      <div className="services-container">
        <div className="section-header reveal">
          <p className="section-tag">מה אנחנו מציעים</p>
          <h2 className="section-title">השירותים שלנו</h2>
          <div className="divider"></div>
          <p className="section-subtitle">פתרון חשבונאי מלא לכל סוג עסק — מעצמאי ועד חברה</p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className="service-icon-wrap">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-tags">
                {service.tags.map((tag, j) => (
                  <span key={j} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
