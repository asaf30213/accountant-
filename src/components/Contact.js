import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', type: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="section-header">
          <p className="section-tag">דברו איתנו</p>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>קבלו ייעוץ חינם עכשיו</h2>
          <div className="divider"></div>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.65)' }}>
            השאירו פרטים ונחזור אליכם תוך 15 דקות
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h4>טלפון</h4>
                <a href="tel:0525703535">052-570-3535</a>
                <a href="tel:0775018200">077-501-8200</a>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">💬</div>
              <div>
                <h4>וואטסאפ</h4>
                <a href="https://wa.me/972525703535" target="_blank" rel="noopener noreferrer">שלח הודעה</a>
                <span className="info-note">זמין 24/7</span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h4>אימייל</h4>
                <a href="mailto:service@cpa-pro.co.il">service@cpa-pro.co.il</a>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">🕐</div>
              <div>
                <h4>שעות פעילות</h4>
                <p>ראשון–חמישי, 09:00–17:00</p>
                <span className="info-note">וואטסאפ פתוח תמיד</span>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h4>מיקום</h4>
                <p>רח' ז'בוטינסקי, פתח תקוה</p>
                <span className="info-note">שירות ארצי דיגיטלי</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            {submitted ? (
              <div className="success-msg">
                <div className="success-icon">✅</div>
                <h3>תודה! קיבלנו את פנייתך</h3>
                <p>נחזור אליך תוך 15 דקות בשעות הפעילות.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3>השאר פרטים לייעוץ חינם</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>שם מלא *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="ישראל ישראלי"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>טלפון *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="050-000-0000"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>אימייל</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@email.com"
                  />
                </div>
                <div className="form-group">
                  <label>סוג עסק</label>
                  <select name="type" value={form.type} onChange={handleChange}>
                    <option value="">בחר סוג עסק</option>
                    <option>עוסק פטור</option>
                    <option>עוסק מורשה</option>
                    <option>חברה פרטית</option>
                    <option>שותפות</option>
                    <option>עמותה</option>
                    <option>אחר</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>הודעה</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="ספר לנו קצת על העסק שלך..."
                  />
                </div>
                <button type="submit" className="btn-primary submit-btn">
                  שלח לייעוץ חינם →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
