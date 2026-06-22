import './index.css'

function App() {
  return (
    <>
      <header className="header">
        <div className="logo">Webis</div>

        <nav>
          <a href="#works">עבודות</a>
          <a href="#included">מה כלול</a>
          <a href="#pricing">חבילות</a>
          <a href="#contact">צור קשר</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-character">
  <img src="/superhero2.webp" alt="" />
</div>
        <div className="hero-content">
          <span className="badge">אתרי תדמית לעסקים קטנים</span>

          <h1>אתר שמציג את העסק שלך כמו שצריך</h1>

          <p>
            בניית אתרי תדמית מודרניים, מהירים ומותאמים למובייל —
            עם עיצוב מקצועי, וואטסאפ, טופס יצירת קשר והעלאה לאוויר.
          </p>

          <div className="hero-actions">
            <a className="btn primary" href="#works">
              צפייה בעבודות
            </a>

            <a className="btn secondary" href="#contact">
              קבלת הצעת מחיר
            </a>
          </div>
        </div>

        {/* <div className="hero-preview">
          <div className="browser-bar">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="preview-content">
            <div className="preview-title"></div>
            <div className="preview-text"></div>
            <div className="preview-text short"></div>

            <div className="preview-grid">
              <div></div>
              <div></div>
              <div></div>
            </div>

            <div className="preview-button"></div>
          </div>
        </div> */}
      </section>

      <section className="trust-strip">
        <div className="trust-track">
          <div className="trust-group">
            <span>✓ מותאם למובייל</span>
            <span>✓ עיצוב מודרני</span>
            <span>✓ וואטסאפ באתר</span>
            <span>✓ טופס יצירת קשר</span>
            <span>✓ העלאה לאוויר</span>
            <span>✓ SEO בסיסי</span>
          </div>

          <div className="trust-group" aria-hidden="true">
            <span>✓ מותאם למובייל</span>
            <span>✓ עיצוב מודרני</span>
            <span>✓ וואטסאפ באתר</span>
            <span>✓ טופס יצירת קשר</span>
            <span>✓ העלאה לאוויר</span>
            <span>✓ SEO בסיסי</span>
          </div>
        </div>
      </section>

      <section id="works" className="section">
        <div className="section-title">
          <span>Portfolio</span>
          <h2>עבודות לדוגמה</h2>
          <p>
            דוגמאות חיות לאתרים שנבנו עבור תחומים שונים —
            כל אתר עם סגנון, צבעים ומבנה שמתאימים לעסק.
          </p>
        </div>

        <div className="work-grid">
          <article className="work-card dark-card">
            <div className="work-image">
              <span>DorFix</span>
            </div>

            <div className="work-content">
              <h3>אתר לטכנאי מחשבים</h3>

              <p>
                אתר תדמית כהה וטכנולוגי עם שירותים, מחירון,
                שאלות נפוצות, כפתור וואטסאפ ועיצוב סייברי.
              </p>

              <div className="tags">
                <span>React</span>
                <span>Vite</span>
                <span>Mobile</span>
              </div>

              <a
                className="work-link"
                href="https://dorfix.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                צפייה באתר
              </a>
            </div>
          </article>

          <article className="work-card light-card">
            <div className="work-image mortgage">
              <span>Adviser</span>
            </div>

            <div className="work-content">
              <h3>אתר ליועץ משכנתאות</h3>

              <p>
                אתר פיננסי ונקי עם מחשבון משכנתא, טופס לידים,
                תהליך עבודה, המלצות ושאלות נפוצות.
              </p>

              <div className="tags">
                <span>Calculator</span>
                <span>Lead Form</span>
                <span>RTL</span>
              </div>

              <a
                className="work-link"
                href="https://adviser-nu.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                צפייה באתר
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="included" className="section included">
        <div className="section-title">
          <span>Included</span>
          <h2>מה כלול באתר?</h2>
          <p>
            כל אתר נבנה כדי להיראות טוב, לעבוד מהר ולעזור ללקוח להשאיר פנייה.
          </p>
        </div>

        <div className="features">
          <div className="feature">
            <h3>עיצוב מותאם לעסק</h3>
            <p>צבעים, סגנון ומבנה שמתאימים לתחום וללקוחות שלך.</p>
          </div>

          <div className="feature">
            <h3>התאמה מלאה למובייל</h3>
            <p>האתר נראה טוב גם בטלפון, גם בטאבלט וגם במחשב.</p>
          </div>

          <div className="feature">
            <h3>טופס יצירת קשר</h3>
            <p>לקוחות יכולים להשאיר פרטים והפנייה מגיעה למייל.</p>
          </div>

          <div className="feature">
            <h3>כפתור WhatsApp</h3>
            <p>גישה מהירה לשליחת הודעה ישירה מהאתר.</p>
          </div>

          <div className="feature">
            <h3>SEO בסיסי</h3>
            <p>כותרות, תיאור אתר ומבנה ראשוני שמתאים לגוגל.</p>
          </div>

          <div className="feature">
            <h3>העלאה לאוויר</h3>
            <p>פריסה לאחסון וחיבור לדומיין במידת הצורך.</p>
          </div>
        </div>
      </section>

      <section className="section process">
        <div className="section-title">
          <span>Process</span>
          <h2>איך זה עובד?</h2>
        </div>

        <div className="steps">
          <div>
            <span>01</span>
            <h3>שיחת אפיון קצרה</h3>
            <p>מבינים מה העסק צריך, מי הלקוחות ומה חשוב להציג.</p>
          </div>

          <div>
            <span>02</span>
            <h3>עיצוב ובנייה</h3>
            <p>בונים אתר נקי, מודרני ומותאם למובייל.</p>
          </div>

          <div>
            <span>03</span>
            <h3>תיקונים ושיפורים</h3>
            <p>עוברים יחד על האתר ומבצעים התאמות לפני העלייה.</p>
          </div>

          <div>
            <span>04</span>
            <h3>העלאה לאוויר</h3>
            <p>מחברים אחסון, דומיין וטופס פניות.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="section pricing">
        <div className="section-title">
          <span>Pricing</span>
          <h2>חבילות לדוגמה</h2>
          <p>
            המחירים מוצגים כנקודת פתיחה. המחיר הסופי נקבע לפי היקף האתר.
          </p>
        </div>

        <div className="pricing-grid">
          <div className="price-card">
            <h3>חבילת בסיס</h3>
            <strong>החל מ־999 ₪</strong>

            <ul>
              <li>עמוד נחיתה אחד</li>
              <li>התאמה למובייל</li>
              <li>כפתור WhatsApp</li>
              <li>טופס יצירת קשר</li>
              <li>העלאה לאוויר</li>
            </ul>

            <a href="#contact" className="btn secondary">
              אני מעוניין
            </a>
          </div>

          <div className="price-card featured">
            <div className="popular">מומלץ</div>

            <h3>חבילה מתקדמת</h3>
            <strong>החל מ־1,499 ₪</strong>

            <ul>
              <li>אתר תדמית מלא</li>
              <li>שירותים + FAQ</li>
              <li>המלצות לקוחות</li>
              <li>SEO בסיסי</li>
              <li>עיצוב מותאם לעסק</li>
            </ul>

            <a href="#contact" className="btn primary">
              קבלת הצעה
            </a>
          </div>

          <div className="price-card">
            <h3>חבילת פרימיום</h3>
            <strong>החל מ־1,999 ₪</strong>

            <ul>
              <li>עיצוב מורחב</li>
              <li>אנימציות עדינות</li>
              <li>כמה אזורי תוכן</li>
              <li>טפסים מתקדמים</li>
              <li>אפיון אישי</li>
            </ul>

            <a href="#contact" className="btn secondary">
              דברו איתי
            </a>
          </div>
          <p className="pricing-note">
  * המחירים אינם כוללים רכישת דומיין, אחסון או שירותים חיצוניים במידת הצורך.
  עלויות אלו משולמות ישירות לספקים ואינן תלויות ב־Webis.
</p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-title">
          <span>FAQ</span>
          <h2>שאלות נפוצות</h2>
        </div>

        <div className="faq">
          <details>
            <summary>כמה זמן לוקח לבנות אתר?</summary>
            <p>
              אתר תדמית פשוט יכול להיות מוכן תוך כמה ימים,
              תלוי בתוכן, בתיקונים ובהיקף העבודה.
            </p>
          </details>

          <details>
            <summary>האם האתר מותאם למובייל?</summary>
            <p>
              כן. כל אתר נבנה מראש כך שייראה טוב במסכים שונים.
            </p>
          </details>

          <details>
            <summary>אפשר לחבר דומיין?</summary>
            <p>
              כן. אפשר לחבר דומיין קיים או לעזור ברכישת דומיין חדש.
            </p>
          </details>

          <details>
            <summary>האם האתר כולל טופס פניות?</summary>
            <p>
              כן. ניתן להוסיף טופס שמגיע למייל וכפתור WhatsApp לפנייה מהירה.
            </p>
          </details>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="contact-box">
          <span className="badge">מתחילים?</span>

          <h2>רוצה אתר לעסק שלך?</h2>

          <p>
            שלח הודעה ונבדוק יחד איזה אתר מתאים לעסק,
            מה חשוב להציג ואיך אפשר להעלות אותו לאוויר במהירות.
          </p>

          <form
            className="contact-form"
            action="https://formsubmit.co/dorazar01@gmail.com"
            method="POST"
          >
            <input type="text" name="name" placeholder="שם מלא" required />
            <input type="tel" name="phone" placeholder="טלפון" required />
            <input type="email" name="email" placeholder="דואר אלקטרוני" />

            <textarea
              name="message"
              placeholder="ספרו בקצרה איזה אתר אתם צריכים"
              rows="5"
            />

            <input
              type="hidden"
              name="_subject"
              value="פנייה חדשה מאתר Webis"
            />

            <button type="submit" className="btn primary">
              שליחת פרטים
            </button>
          </form>

          <a className="whatsapp-link" href="https://wa.me/972545909764">
            או שלחו הודעה בוואטסאפ
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>Webis © 2026</p>
        <span>אתרי תדמית מודרניים לעסקים קטנים</span>
      </footer>
    </>
  )
}

export default App