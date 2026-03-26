import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import QuoteBlock from '../components/QuoteBlock';
import { useLanguage } from '../i18n/LanguageContext';

function Philosophy() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            <span>{t('philosophy.hero.title')}</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('philosophy.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Intro — What is Kundalini? */}
      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            label={t('philosophy.intro.label')}
            title={t('philosophy.intro.title')}
          />
          <p className="philosophy-text">
            {t('philosophy.intro.text')}
          </p>
        </div>
      </section>

      {/* Energy System — with graphic */}
      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <SectionHeader
            label={t('philosophy.energy.label')}
            title={t('philosophy.energy.title')}
          />
          <div className="philosophy-split">
            <div className="philosophy-split__image">
              <img
                src="/images/kundalini-yoga-symbol.jpg"
                alt="Kundalini energy system — chakras along the spine"
                draggable={false}
              />
            </div>
            <div className="philosophy-split__content">
              <p className="philosophy-text">
                {t('philosophy.energy.text')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C.G. Jung */}
      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            label={t('philosophy.jung.label')}
            title={t('philosophy.jung.title')}
          />
          <p className="philosophy-text">
            {t('philosophy.jung.text')}
          </p>
          <div className="philosophy-quotes">
            <QuoteBlock text={t('philosophy.jung.quote1')} author="C.G. Jung" />
            <QuoteBlock text={t('philosophy.jung.quote2')} author="C.G. Jung" />
          </div>
        </div>
      </section>

      {/* Osho */}
      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            label={t('philosophy.osho.label')}
            title={t('philosophy.osho.title')}
          />
          <p className="philosophy-text">
            {t('philosophy.osho.text')}
          </p>
          <div className="philosophy-quotes">
            <QuoteBlock text={t('philosophy.osho.quote1')} author="Osho" />
            <QuoteBlock text={t('philosophy.osho.quote2')} author="Osho" />
          </div>
        </div>
      </section>

      {/* Transformation */}
      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            label={t('philosophy.transform.label')}
            title={t('philosophy.transform.title')}
          />
          <p className="philosophy-text">
            {t('philosophy.transform.text')}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--dark">
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <h2 className="section__title" style={{ color: '#fff' }}>
            {t('philosophy.cta.title')}
          </h2>
          <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', marginBottom: 'var(--space-lg)' }}>
            {t('philosophy.cta.text')}
          </p>
          <Link to="/events" className="btn btn-primary btn-lg">
            {t('philosophy.cta.button')}
          </Link>
        </div>
      </section>
    </>
  );
}

export default Philosophy;
