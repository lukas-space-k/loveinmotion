import SectionHeader from '../components/SectionHeader';
import { useLanguage } from '../i18n/LanguageContext';

function Contact() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero" style={{ paddingBottom: '0' }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            <span>{t('contact.hero.title')}</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('contact.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-item__icon">📍</div>
              <div>
                <p className="contact-item__label">{t('contact.address.label')}</p>
                <p className="contact-item__value">{t('contact.address.value')}</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item__icon">🕐</div>
              <div>
                <p className="contact-item__label">{t('contact.time.label')}</p>
                <p className="contact-item__value">{t('contact.time.value')}</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item__icon">💝</div>
              <div>
                <p className="contact-item__label">{t('contact.donation.label')}</p>
                <p className="contact-item__value">{t('contact.donation.value')}</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-item__icon">📸</div>
              <div>
                <p className="contact-item__label">{t('contact.instagram.label')}</p>
                <a href="https://www.instagram.com/loveinmotionwakeup/" target="_blank" rel="noreferrer" className="contact-item__value" style={{ color: 'var(--color-accent)' }}>
                  {t('contact.instagram.value')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <SectionHeader
            label={t('contact.directions.label')}
            title={t('contact.directions.title')}
          />
          <div style={{ borderRadius: '16px', overflow: 'hidden', height: '400px', background: 'var(--color-sand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <iframe
              title="Love in Motion Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2429.5!2d13.4213!3d52.4867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDI5JzEyLjEiTiAxM8KwMjUnMTYuNyJF!5e0!3m2!1sen!2sde!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <SectionHeader
            label={t('contact.notes.label')}
            title={t('contact.notes.title')}
          />
          <div style={{ display: 'grid', gap: '16px', textAlign: 'left' }}>
            {[
              t('contact.notes.note1'),
              t('contact.notes.note2'),
              t('contact.notes.note3'),
              t('contact.notes.note4'),
            ].map((note, i) => (
              <div key={i} className="card" style={{ padding: '16px 24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: 'var(--color-olive)', fontWeight: 700 }}>✓</span>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
