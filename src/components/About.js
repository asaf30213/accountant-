import React, { useEffect, useRef } from 'react';
import './About.css';

const advantages = [
  { icon: '⚡', title: 'מענה תוך 15 דקות', desc: 'צוות זמין ומגיב — לא תחכה' },
  { icon: '🌐', title: 'שירות דיגיטלי ארצי', desc: 'עובדים איתך מכל מקום בישראל' },
  { icon: '📊', title: 'דשבורד פיננסי בזמן אמת', desc: 'תמונה ברורה של הכספים שלך תמיד' },
  { icon: '🧠', title: 'ייעוץ מס ללא הגבלה', desc: 'שאל כמה שתרצה, בלי עלות נוספת' },
  { icon: '🔒', title: 'סודיות מלאה', desc: 'המידע שלך מוגן ומאובטח לחלוטין' },
  { icon: '✅', title: 'פתיחת תיק בחינם', desc: 'מתחילים בלי עלות ובלי סיכון' },
];

function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    const els = ref.current?.querySelectorAll('.reveal');
    els?.forEach(e => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about-container">
        <div className="about-content">
          <div className="about-text reveal">
            <p className="about-tag">מי אנחנו</p>
            <h2 className="section-title">מקצועיות, אמינות<br />ותוצאות אמיתיות</h2>
            <div className="divider-left"></div>
            <p className="about-desc">
              אנחנו משרד ראיית חשבון עם מעל 25 שנות ניסיון, המשרת מעל 2,000 לקוחות ברחבי הארץ.
              הצוות שלנו מורכב מ-19 אנשי מקצוע מוסמכים המתמחים בייעוץ מס, הנהלת חשבונות
              ותכנון פיננסי לעסקים ועצמאים.
            </p>
            <p className="about-desc">
              המטרה שלנו פשוטה: לחסוך לך כסף, לחסוך לך זמן, ולתת לך שקט נפשי
              בכל מה שקשור לענייני המס והחשבונאות שלך.
            </p>
            <div className="about-numbers">
              <div className="about-num">
                <span>13+</span>
                <p>שנות פעילות</p>
              </div>
              <div className="about-num">
                <span>2,000+</span>
                <p>לקוחות פעילים</p>
              </div>
              <div className="about-num">
                <span>19</span>
                <p>אנשי מקצוע</p>
              </div>
            </div>
          </div>

          <div className="about-advantages">
            {advantages.map((item, i) => (
              <div className={`advantage-card reveal reveal-delay-${(i % 3) + 1}`} key={i}>
                <div className="advantage-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
