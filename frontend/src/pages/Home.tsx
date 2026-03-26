import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeader from '../components/SectionHeader';
import EventCard from '../components/EventCard';
import ChakraCard from '../components/ChakraCard';
import QuoteBlock from '../components/QuoteBlock';

const upcomingEvents = [
  { title: 'Love in Motion — April Session', date: '2026-04-07', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const },
  { title: 'Love in Motion — Spring Awakening', date: '2026-04-14', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'extended' as const },
  { title: 'Love in Motion — April Session', date: '2026-04-21', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const },
];

const chakraTeaser = [
  { name: 'Wurzel', number: 1, color: '#E53935', sanskritName: 'Muladhara', bodyPosition: 'Basis der Wirbelsäule' },
  { name: 'Herz', number: 4, color: '#66BB6A', sanskritName: 'Anahata', bodyPosition: 'Mitte der Brust' },
  { name: 'Krone', number: 7, color: '#9C27B0', sanskritName: 'Sahasrara', bodyPosition: 'Scheitel des Kopfes' },
];

function Home() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1 className="hero__title fade-in-up">
            Awaken.<br />Move.<br /><span>Love.</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('home.hero.subtitle')}
          </p>
          <div className="hero__actions fade-in-up fade-in-up-delay-2">
            <Link to="/events" className="btn btn-primary btn-lg">{t('home.hero.button1')}</Link>
            <Link to="/about" className="btn btn-outline btn-lg">{t('home.hero.button2')}</Link>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="section">
        <div className="container" style={{ maxWidth: '720px', textAlign: 'center' }}>
          <SectionHeader
            label={t('home.about.label')}
            title={t('home.about.title')}
          />
          <p style={{ fontSize: '18px', lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
            {t('home.about.text')}
          </p>
          <div style={{ marginTop: '32px' }}>
            <Link to="/about" className="btn btn-outline">{t('home.about.button')}</Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container">
          <SectionHeader
            label={t('home.events.label')}
            title={t('home.events.title')}
            subtitle={t('home.events.subtitle')}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px', margin: '0 auto' }}>
            {upcomingEvents.map((event, i) => (
              <EventCard key={i} {...event} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/events" className="btn btn-accent">{t('home.events.button')}</Link>
          </div>
        </div>
      </section>

      {/* Chakra Teaser */}
      <section className="section">
        <div className="container">
          <SectionHeader
            label={t('home.chakras.label')}
            title={t('home.chakras.title')}
            subtitle={t('home.chakras.subtitle')}
          />
          <div className="grid grid-3">
            {chakraTeaser.map((chakra) => (
              <ChakraCard key={chakra.number} {...chakra} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/chakras" className="btn btn-outline">{t('home.chakras.button')}</Link>
          </div>
        </div>
      </section>

      {/* Quote with Osho image */}
      <section className="section section--dark">
        <div className="container">
          <div className="quote-with-image">
            <div className="quote-with-image__photo">
              <img src="/images/osho-black-and-white.webp" alt="Osho" />
            </div>
            <div className="quote-with-image__content">
              <QuoteBlock
                text={t('home.quote.text')}
                author="Osho"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
