import React, { useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'דוד כהן',
    role: 'עוסק מורשה — תקשורת ושיווק',
    text: 'עברתי אליהם לפני שנתיים אחרי שנסתכסתי עם רואה חשבון קודם. מאז שקט נפשי מוחלט. הם מטפלים בכל מה שצריך, מגיבים תוך דקות ותמיד מוצאים לי ניכויים שלא ידעתי שמגיעים לי.',
    stars: 5,
    initials: 'ד"כ',
    color: '#2a5298',
  },
  {
    name: 'שרה לוין',
    role: 'מנכ"לית — חברת שיווק דיגיטלי',
    text: 'פתחנו חברה בע"מ לפני שנה ולא ידעתי מאיפה להתחיל. הצוות של CPA Pro לקח את הכל עליהם — רישום, מע"מ, שכר עובדים — הכל עובד כמו שעון. ממליצה בחום לכל עצמאי!',
    stars: 5,
    initials: 'ש"ל',
    color: '#c9a84c',
  },
  {
    name: 'מיכאל אמר',
    role: 'עורך דין עצמאי',
    text: 'כבעל מקצוע חופשי הייתי צריך מישהו שמבין את הניואנסים המיסויים של עורכי דין. CPA Pro הם המומחים. חסכו לי עשרות אלפי שקלים בדוח השנתי האחרון.',
    stars: 5,
    initials: 'מ"א',
    color: '#0f2444',
  },
];

function StarRating({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="star">★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.15 }
    );
    const cards = ref.current?.querySelectorAll('.reveal');
    cards?.forEach(c => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="testimonials" ref={ref} id="testimonials">
      <div className="testimonials-container">
        <div className="section-header reveal">
          <p className="section-tag">מה אומרים עלינו</p>
          <h2 className="section-title">לקוחות שמרוצים מדברים</h2>
          <div className="divider"></div>
          <p className="section-subtitle">מעל 2,000 לקוחות בחרו בנו — זה לא במקרה</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className={`testimonial-card reveal reveal-delay-${i + 1}`}>
              <div className="testimonial-top">
                <div className="testimonial-avatar" style={{ background: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
                <div className="testimonial-quote-mark">"</div>
              </div>
              <StarRating count={t.stars} />
              <p className="testimonial-text">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-cta reveal">
          <div className="cta-badge">⭐ דירוג ממוצע 5/5 מתוך 200+ ביקורות ב-Google</div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
