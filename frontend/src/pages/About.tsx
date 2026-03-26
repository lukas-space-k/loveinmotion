import { useLanguage } from '../i18n/LanguageContext';
import SectionHeader from '../components/SectionHeader';
import QuoteBlock from '../components/QuoteBlock';

function About() {
  const { t } = useLanguage();

  const steps = [
    { step: '01', title: t('about.session.step1.title'), text: t('about.session.step1.text') },
    { step: '02', title: t('about.session.step2.title'), text: t('about.session.step2.text') },
    { step: '03', title: t('about.session.step3.title'), text: t('about.session.step3.text') },
    { step: '04', title: t('about.session.step4.title'), text: t('about.session.step4.text') },
  ];

  return (
    <>
      <section className="hero" style={{ paddingBottom: '0' }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            {t('about.hero.title').split('Love in Motion')[0]}<span>Love in Motion</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader label={t('about.practice.label')} title={t('about.practice.title')} />
          <div style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
            <p style={{ marginBottom: '24px' }}>
              {t('about.practice.p1')}
            </p>
            <p style={{ marginBottom: '24px' }}>
              {t('about.practice.p2')}
            </p>
            <p>
              {t('about.practice.p3')}
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader label={t('about.founder.label')} title={t('about.founder.title')} />
          <div style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
            <p style={{ marginBottom: '24px' }}>
              {t('about.founder.p1')}
            </p>
            <p>
              {t('about.founder.p2')}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader label={t('about.session.label')} title={t('about.session.title')} />
          <div style={{ display: 'grid', gap: '24px' }}>
            {steps.map((item) => (
              <div key={item.step} className="card" style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '32px', fontWeight: 800, color: 'var(--color-terracotta)', lineHeight: 1, flexShrink: 0 }}>{item.step}</span>
                <div>
                  <h4 className="card__title">{item.title}</h4>
                  <p className="card__text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <QuoteBlock
            text={t('about.quote.text')}
            author="Alejandro Jodorowsky"
          />
        </div>
      </section>
    </>
  );
}

export default About;
