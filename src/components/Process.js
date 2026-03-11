import React, { useEffect, useRef } from 'react';
import './Process.css';

const steps = [
  {
    number: '01',
    icon: '☎️',
    title: 'שיחת ייעוץ חינם',
    desc: 'מתקשרים אלינו או משאירים פרטים. בשיחה קצרה נבין את העסק שלך ונתאים את החבילה הנכונה.',
    highlight: 'ללא עלות, ללא התחייבות',
  },
  {
    number: '02',
    icon: '📂',
    title: 'פתיחת תיק ב-48 שעות',
    desc: 'אנחנו מטפלים בכל הניירת — פתיחת תיק ברשויות, רישום מע"מ, ביטוח לאומי. הכל ממוסמך ומוכן.',
    highlight: 'מהר, נקי, בלי כאב ראש',
  },
  {
    number: '03',
    icon: '🛡️',
    title: 'אנחנו מנהלים, אתה צומח',
    desc: 'מרגע זה אנחנו מטפלים בכל הדוחות, התשלומים והדיווחים. אתה מתמקד בעסק, אנחנו בחשבונות.',
    highlight: 'שקט נפשי לאורך כל השנה',
  },
];

function Process() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.15 }
    );
    const els = ref.current?.querySelectorAll('.reveal');
    els?.forEach(e => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="process" ref={ref} id="process">
      <div className="process-container">
        <div className="section-header reveal">
          <p className="section-tag">איך עובדים איתנו</p>
          <h2 className="section-title">3 צעדים פשוטים להתחיל</h2>
          <div className="divider"></div>
          <p className="section-subtitle">תהליך ברור, מהיר ונטול כאב ראש מהרגע הראשון</p>
        </div>

        <div className="process-steps">
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div className={`process-step reveal reveal-delay-${i + 1}`}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                <div className="step-highlight">
                  <span className="highlight-dot">✓</span>
                  {step.highlight}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="step-connector">
                  <div className="connector-line"></div>
                  <div className="connector-arrow">←</div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
