import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import SectionHeader from '../components/SectionHeader';
import EventCard from '../components/EventCard';

function Events() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'regular' | 'extended'>('all');

  const allEvents = [
    { title: 'Love in Motion — April Session', date: '2026-04-07', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const, description: t('events.event1.description') },
    { title: 'Love in Motion — Spring Awakening', date: '2026-04-14', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'extended' as const, description: t('events.event2.description') },
    { title: 'Love in Motion — April Session', date: '2026-04-21', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const, description: t('events.event3.description') },
    { title: 'Love in Motion — April Session', date: '2026-04-28', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const, description: t('events.event4.description') },
    { title: 'Love in Motion — Beltane Special', date: '2026-05-01', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'extended' as const, description: t('events.event5.description') },
    { title: 'Love in Motion — Mai Session', date: '2026-05-05', time: '20:30', location: 'Hasenheide 9, Berlin', type: 'regular' as const, description: t('events.event6.description') },
  ];

  const filtered = filter === 'all' ? allEvents : allEvents.filter((e) => e.type === filter);

  return (
    <>
      <section className="hero" style={{ paddingBottom: '0' }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            <span>Events</span> & Sessions
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('events.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', justifyContent: 'center' }}>
            {(['all', 'regular', 'extended'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`}
              >
                {f === 'all' ? t('events.filter.all') : f === 'regular' ? 'Regular' : '✦ Extended'}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filtered.map((event, i) => (
              <EventCard key={i} {...event} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
          <SectionHeader
            label={t('events.extended.label')}
            title={t('events.extended.title')}
            subtitle={t('events.extended.subtitle')}
          />
        </div>
      </section>
    </>
  );
}

export default Events;
