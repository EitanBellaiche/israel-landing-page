// SushiLandingPage.jsx
import React, { useState, useEffect, useRef } from "react";
import "./SushiLandingPage.css";

import israelPhoto from "./assets/israel-photo.jpeg";
import salmon from "./assets/salmon.jpeg";
import sushiParty from "./assets/sushi-party.jpeg";
import sushiRolls from "./assets/sushi-rools.jpeg";
import tuna from "./assets/tuna.jpeg";

export default function SushiLandingPage() {
  const phoneNumber = "0528205470";
  const whatsappLink = `https://wa.me/972528205470?text=${encodeURIComponent(
    "היי, ראיתי את דף הנחיתה ורוצה לקבל פרטים על דוכן הסושי לאירוע 😊"
  )}`;

  // סליידר לתמונה בצד ימין
  const heroImages = [
    { src: sushiParty, alt: "דוכן סושי באירוע" },
    { src: sushiRolls, alt: "מגשי רולים מעוצבים" },
    { src: salmon, alt: "סשימי סלמון טרי" },
  ];
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentHeroIndex((p) => (p + 1) % heroImages.length),
      5000
    );
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // גלריית אירועים
  const galleryImages = [
    { src: sushiParty, alt: "אירוע סושי – אווירה חגיגית" },
    { src: sushiRolls, alt: "מגש רולים צבעוניים" },
    { src: tuna, alt: "סושי טונה איכותי" },
    { src: salmon, alt: "סשימי סלמון" },
    { src: israelPhoto, alt: "אירוע בנהריה והסביבה" },
  ];
  const [activeGalleryImage, setActiveGalleryImage] = useState(galleryImages[0]);

  // רפרנסים לסקרול חלק
  const aboutRef = useRef(null);
  const upgradesRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);

  const scrollTo = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sushi-page" dir="rtl">
      {/* נב בר עליון */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand">
            <span className="brand-logo">🍣</span>
            <div>
              <div className="brand-title">Sushi Live Bar</div>
              <div className="brand-subtitle">דוכן סושי לאירועים · נהריה</div>
            </div>
          </div>

          <nav className="nav-links">
            <button onClick={() => scrollTo(aboutRef)}>על הדוכן</button>
            <button onClick={() => scrollTo(upgradesRef)}>שדרוגים</button>
            <button onClick={() => scrollTo(galleryRef)}>גלריה</button>
            <button onClick={() => scrollTo(contactRef)}>צור קשר</button>
          </nav>

          <a className="nav-cta" href={`tel:${phoneNumber}`}>
            📞 {phoneNumber}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="sushi-hero hero-section">
        <div className="sushi-hero-content">
          <span className="hero-badge">נהריה והסביבה · דוכן סושי פרונטלי</span>
          <h1>דוכן סושי בלייב לאירועים שלא מפסיקים לדבר עליהם</h1>
          <p className="hero-subtitle">
            שף סושי שמגיע עד אליכם, מגולגל על המקום מול האורחים, בעמדה מעוצבת שגורמת
            לכל אירוע להרגיש כמו מסעדת שף – בלי שתצאו מהבית.
          </p>
          <div className="hero-cta-group">
            <button className="btn primary" onClick={() => scrollTo(contactRef)}>
              📅 בקשת הצעת מחיר
            </button>
            <a className="btn secondary" href={whatsappLink} target="_blank" rel="noreferrer">
              💬 שליחת ווטסאפ מהיר
            </a>
          </div>
          <p className="hero-note">
            החל מ־<strong>150 ₪ לאדם</strong> · מינימום <strong>20 אורחים</strong>
          </p>
        </div>

        <aside className="sushi-hero-card">
          <div className="hero-image-wrapper">
            <img
              src={heroImages[currentHeroIndex].src}
              alt={heroImages[currentHeroIndex].alt}
              className="hero-image"
            />
            <div className="hero-image-indicators">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={
                    "hero-dot" + (index === currentHeroIndex ? " hero-dot-active" : "")
                  }
                  onClick={() => setCurrentHeroIndex(index)}
                  aria-label={`תמונה ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="hero-card-tag">חוויית שואו מול האורחים</div>
          <h2>סושי טרי שמוכן מול העיניים</h2>
          <ul>
            <li>גלגול והכנה במקום מול האורחים</li>
            <li>מגוון רולים, כולל צמחוני וטבעוני</li>
            <li>עמדה מעוצבת, נקייה ומרשימה</li>
            <li>מתאים לימי הולדת, בר/בת מצווה, אירועים עסקיים ועוד</li>
          </ul>
          <p className="hero-card-price">
            חבילת בסיס: <strong>150 ₪ לאדם</strong> (מינימום 20 אורחים)
          </p>
        </aside>
      </section>

      <main>
        {/* ABOUT / יתרונות */}
        <section className="section" ref={aboutRef}>
          <h2 className="section-title">למה הדוכן הזה עושה את ההבדל?</h2>
          <div className="section-subtitle">
            לא עוד מגשי סושי שמגיעים מראש – אלא שואו חי, טרי ומקצועי שמרים את כל האירוע.
          </div>
          <div className="cards-grid">
            <div className="info-card">
              <h3>טריות שלא מתווכחים איתה</h3>
              <p>הכל נחתך ומגולגל על המקום. האורחים רואים בדיוק מה נכנס לכל רול.</p>
            </div>
            <div className="info-card">
              <h3>נראות אינסטגרמית</h3>
              <p>עמדה מעוצבת, מגשים צבעוניים ותצוגה שנראית פגז בתמונות ובסטוריז.</p>
            </div>
            <div className="info-card">
              <h3>מותאם לקהל</h3>
              <p>חריפות, סוגי דגים, צמחוני/טבעוני – בונים יחד תפריט שמתאים לאורחים.</p>
            </div>
            <div className="info-card">
              <h3>אתם רק מארחים</h3>
              <p>אנחנו מגיעים עם כל הציוד, מקימים, מגישים ומפנים. בלי כאב ראש.</p>
            </div>
          </div>
        </section>

        {/* שדרוגים */}
        <section className="section section-alt" ref={upgradesRef}>
          <h2 className="section-title">שדרוגים לחוויה עוד יותר מושקעת</h2>
          <p className="section-subtitle">
            אפשר להרחיב את החוויה עם מגוון מנות משלימות שמכסים את כל האירוע.
          </p>
          <div className="cards-grid upgrades-grid">
            <div className="upgrade-card">
              <span className="tag">🐠 סשימי</span>
              <h3>צלחות סשימי מדויקות</h3>
              <p>
                נתחים נאים של דגים איכותיים, חתוכים בסכין שף ומוגשים בצורה אלגנטית לאורחים
                שאוהבים רמה גבוהה.
              </p>
            </div>
            <div className="upgrade-card">
              <span className="tag">🔥 מוקפצים בווק</span>
              <h3>מוקפצים טריים במקום</h3>
              <p>
                ווק לוהט עם ירקות, נודלס ועוף/טופו – מתבשל מול האורחים עם ריח שממלא את כל
                האוויר.
              </p>
            </div>
            <div className="upgrade-card">
              <span className="tag">🥗 פתיחים</span>
              <h3>מנות ראשונות מפנקות</h3>
              <p>
                אדממה, סלטים, גיוזה ועוד פתיחים יפניים – כדי שהאורחים יתחילו את הערב כבר עם
                חיוך.
              </p>
            </div>
          </div>
          <p className="upgrade-note">
            בוחרים שדרוגים מתוך תפריט מפורט שנשלח אליכם לאחר השארת פרטים או שיחת טלפון.
          </p>
        </section>

        {/* גלריה */}
        <section className="section gallery-section" ref={galleryRef}>
          <h2 className="section-title">איך זה נראה בשטח?</h2>
          <p className="section-subtitle">
            כמה תמונות מאירועים אחרונים – כדי שתוכלו לדמיין איך זה נראה אצלכם.
          </p>

          <div className="gallery-layout">
            <div className="gallery-main">
              <img
                src={activeGalleryImage.src}
                alt={activeGalleryImage.alt}
                className="gallery-main-image"
              />
              <p className="gallery-caption">{activeGalleryImage.alt}</p>
            </div>

            <div className="gallery-thumbs">
              {galleryImages.map((img) => (
                <button
                  key={img.alt}
                  type="button"
                  className={
                    "gallery-thumb-btn" +
                    (img.alt === activeGalleryImage.alt ? " gallery-thumb-active" : "")
                  }
                  onClick={() => setActiveGalleryImage(img)}
                >
                  <img src={img.src} alt={img.alt} className="gallery-thumb-image" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* איך זה עובד */}
        <section className="section">
          <h2 className="section-title">איך זה עובד בפועל?</h2>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">1</div>
              <h3>שיחת היכרות קצרה</h3>
              <p>
                מספרים על סוג האירוע, כמות האורחים, המיקום והתקציב – ובונים יחד כיוון ראשוני.
              </p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>סגירת תפריט ותאריך</h3>
              <p>
                בוחרים רולים, שדרוגים וזמנים, סוגרים מחיר ותנאים – ואתם מקבלים הכל מסודר בווטסאפ.
              </p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>מגיעים, מקימים ומפנקים</h3>
              <p>
                אנחנו מגיעים עם עמדה מאובזרת, מכינים הכל במקום, מגישים לאורחים ומשאירים אתכם עם
                מחמאות.
              </p>
            </div>
          </div>
        </section>

        {/* מחיר + CTA */}
        <section className="section section-highlight">
          <div className="pricing-card">
            <h2>חבילת בסיס לדוכן סושי פרונטלי</h2>
            <p className="price">
              <span className="price-amount">150 ₪</span>
              <span className="price-unit">למוזמן</span>
            </p>
            <p className="price-note">
              מינימום 20 מוזמנים · כולל דוכן סושי פרונטלי, גלגול בלייב והגשה מקצועית.
            </p>
            <ul className="price-list">
              <li>מגוון רולים טריים לבחירה</li>
              <li>אפשרות למנות צמחוניות וטבעוניות</li>
              <li>הגעה עם כל הציוד הנדרש לאירוע</li>
              <li>אופציה לשדרוגים: סשימי, מוקפצים, פתיחים ועוד</li>
            </ul>
            <div className="hero-cta-group center">
              <button className="btn primary" onClick={() => scrollTo(contactRef)}>
                📅 שליחת פרטים וסגירת תאריך
              </button>
              <a className="btn secondary" href={whatsappLink} target="_blank" rel="noreferrer">
                💬 שיחת ווטסאפ עם השף
              </a>
            </div>
          </div>
        </section>

        {/* טופס קשר */}
        <section className="section contact-section" ref={contactRef}>
          <h2 className="section-title">נשמע טוב? נשאר רק לדבר</h2>
          <p className="contact-text">
            מלאו כמה פרטים קצרים ונחזור אליכם עם הצעה מסודרת, תפריט מלא ותאריכים פנויים.
          </p>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "כרגע זה טופס הדגמה בלבד.\nאפשר לחבר אותו בקלות למייל / API / וואטסאפ של החבר שלך."
              );
            }}
          >
            <div className="form-row">
              <div className="form-field">
                <label>שם מלא</label>
                <input type="text" placeholder="לדוגמה: אורן לוי" required />
              </div>
              <div className="form-field">
                <label>טלפון</label>
                <input type="tel" placeholder="לדוגמה: 052-0000000" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label>תאריך משוער לאירוע</label>
                <input type="date" />
              </div>
              <div className="form-field">
                <label>כמות משוערת של אורחים</label>
                <input type="number" min="10" placeholder="לדוגמה: 40" />
              </div>
            </div>
            <div className="form-field">
              <label>פרטים נוספים על האירוע</label>
              <textarea
                rows="3"
                placeholder="לדוגמה: יום הולדת 30 בבית בנהריה, קהל מעורב, חלק צמחונים..."
              ></textarea>
            </div>
            <button type="submit" className="btn primary full-width">
              שלחו פרטים – ונחזור אליכם
            </button>
          </form>

          <div className="contact-direct">
            <p>או ליצור קשר ישיר:</p>
            <p>
              📞 <a href={`tel:${phoneNumber}`}>{phoneNumber}</a> · 💬{" "}
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                ווטסאפ מהיר
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* כפתור וואטסאפ צף */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="פתיחת ווטסאפ"
      >
        💬
      </a>

      <footer className="footer">
        <p>דוכן סושי פרונטלי לאירועים · נהריה והסביבה</p>
        <p>© {new Date().getFullYear()} Sushi Live Bar</p>
      </footer>
    </div>
  );
}
