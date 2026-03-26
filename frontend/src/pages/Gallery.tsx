import SectionHeader from '../components/SectionHeader';
import InstagramEmbed from '../components/InstagramEmbed';
import { useLanguage } from '../i18n/LanguageContext';

const INSTAGRAM_PROFILE = 'https://www.instagram.com/loveinmotionwakeup/';

// Paste real Instagram post/reel URLs here.
// Format: 'https://www.instagram.com/p/POST_ID/' or 'https://www.instagram.com/reel/REEL_ID/'
const INSTAGRAM_POSTS: string[] = [
  // Example: 'https://www.instagram.com/p/ABC123/',
];

function Gallery() {
  const { t } = useLanguage();

  return (
    <>
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            <span>{t('gallery.hero.title')}</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('gallery.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '1100px' }}>
          <SectionHeader
            label={t('gallery.instagram.label')}
            title={t('gallery.instagram.title')}
            subtitle={t('gallery.instagram.subtitle')}
          />

          {INSTAGRAM_POSTS.length > 0 ? (
            <div className="gallery-grid">
              {INSTAGRAM_POSTS.map((url) => (
                <InstagramEmbed key={url} url={url} />
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              <p>{t('gallery.instagram.loading')}</p>
              <a
                href={INSTAGRAM_PROFILE}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
              >
                {t('gallery.instagram.button')}
              </a>
            </div>
          )}

          {INSTAGRAM_POSTS.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <a
                href={INSTAGRAM_PROFILE}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
              >
                {t('gallery.instagram.more')}
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Gallery;
