import { useLanguage } from '../i18n/LanguageContext';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          {t('footer.copyright')}
        </p>
        <div className="footer__links">
          <a href="https://www.instagram.com/loveinmotionwakeup/" target="_blank" rel="noreferrer" className="footer__link">
            Instagram
          </a>
          <a href="mailto:info@loveinmotion.app" className="footer__link">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
