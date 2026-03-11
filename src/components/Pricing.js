import React, { useState } from 'react';
import './Pricing.css';

const plans = [
  {
    name: 'עוסק פטור',
    price: '115',
    period: 'לחודש',
    desc: 'מושלם לעצמאים עם מחזור שנתי נמוך',
    features: [
      'הנהלת חשבונות בסיסית',
      'דוח שנתי',
      'ביטוח לאומי',
      'ייעוץ מס שוטף',
      'מענה תוך 24 שעות',
    ],
    notIncluded: ['דוחות מע"מ', 'תלושי שכר'],
    cta: 'התחל עכשיו',
    popular: false,
  },
  {
    name: 'עוסק מורשה',
    price: '295',
    period: 'לחודש',
    desc: 'הפתרון הפופולרי ביותר לעצמאים',
    features: [
      'הנהלת חשבונות מלאה',
      'דוחות מע"מ דו-חודשיים',
      'דוח שנתי',
      'מקדמות מס הכנסה',
      'ביטוח לאומי',
      'ייעוץ מס ללא הגבלה',
      'מענה תוך 15 דקות',
    ],
    notIncluded: ['תלושי שכר'],
    cta: 'הצטרף עכשיו',
    popular: true,
  },
  {
    name: 'חברה פרטית',
    price: '795',
    period: 'לחודש',
    desc: 'שירות מלא לחברות בע"מ',
    features: [
      'הנהלת חשבונות מלאה',
      'דוחות מע"מ',
      'דוחות כספיים שנתיים',
      'ניהול שכר עד 5 עובדים',
      'ייצוג מול רשות המיסים',
      'ייעוץ מס ותכנון שנתי',
      'מענה תוך 15 דקות',
      'דשבורד פיננסי',
    ],
    notIncluded: [],
    cta: 'דברו איתנו',
    popular: false,
  },
  {
    name: 'שותפות / עמותה',
    price: '350',
    period: 'לחודש',
    desc: 'מותאם לשותפויות ועמותות',
    features: [
      'הנהלת חשבונות',
      'דוחות מע"מ',
      'דוח שנתי',
      'ניהול שכר',
      'ייעוץ מס שוטף',
      'מענה תוך 24 שעות',
    ],
    notIncluded: ['דשבורד פיננסי'],
    cta: 'התחל עכשיו',
    popular: false,
  },
];

function Pricing() {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-container">
        <div className="section-header">
          <p className="section-tag">תמחור שקוף</p>
          <h2 className="section-title">מחירים ברורים, ללא הפתעות</h2>
          <div className="divider"></div>
          <p className="section-subtitle">בחר את החבילה המתאימה לך — תמיד אפשר לשדרג</p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">הכי פופולרי ⭐</div>}
              <div className="plan-header">
                <h3>{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
                <div className="plan-price">
                  <span className="currency">₪</span>
                  <span className="amount">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
              </div>

              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  <li key={j} className="feature included">
                    <span className="check">✓</span> {f}
                  </li>
                ))}
                {plan.notIncluded.map((f, j) => (
                  <li key={j} className="feature not-included">
                    <span className="x">✕</span> {f}
                  </li>
                ))}
              </ul>

              <button
                className={plan.popular ? 'btn-primary plan-btn' : 'plan-btn plan-btn-outline'}
                onClick={scrollToContact}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-note">
          <span>💡</span>
          <p>כל המחירים אינם כוללים מע"מ. פתיחת תיק ושיחת ייעוץ ראשונה — <strong>בחינם לחלוטין</strong>.</p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
