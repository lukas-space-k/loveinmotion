import { useState, useEffect } from 'react';
import SectionHeader from '../components/SectionHeader';
import ChakraAccordion from '../components/ChakraAccordion';
import BodySilhouette from '../components/BodySilhouette';
import ChakraBottomSheet from '../components/ChakraBottomSheet';
import { useLanguage } from '../i18n/LanguageContext';

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${breakpoint}px)`).matches : false
  );
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [breakpoint]);
  return isMobile;
}

function Chakras() {
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  const [activeChakra, setActiveChakra] = useState<number | null>(null);
  const [sheetChakra, setSheetChakra] = useState<number | null>(null);

  const chakras = [
    { name: t('chakras.chakra1.name'), number: 1, color: '#E53935', sanskritName: 'Muladhara', bodyPosition: t('chakras.chakra1.position'), description: t('chakras.chakra1.description') },
    { name: t('chakras.chakra2.name'), number: 2, color: '#F5A623', sanskritName: 'Svadhisthana', bodyPosition: t('chakras.chakra2.position'), description: t('chakras.chakra2.description') },
    { name: t('chakras.chakra3.name'), number: 3, color: '#F5C518', sanskritName: 'Manipura', bodyPosition: t('chakras.chakra3.position'), description: t('chakras.chakra3.description') },
    { name: t('chakras.chakra4.name'), number: 4, color: '#66BB6A', sanskritName: 'Anahata', bodyPosition: t('chakras.chakra4.position'), description: t('chakras.chakra4.description') },
    { name: t('chakras.chakra5.name'), number: 5, color: '#29B6F6', sanskritName: 'Vishuddha', bodyPosition: t('chakras.chakra5.position'), description: t('chakras.chakra5.description') },
    { name: t('chakras.chakra6.name'), number: 6, color: '#5C3D99', sanskritName: 'Ajna', bodyPosition: t('chakras.chakra6.position'), description: t('chakras.chakra6.description') },
    { name: t('chakras.chakra7.name'), number: 7, color: '#9C27B0', sanskritName: 'Sahasrara', bodyPosition: t('chakras.chakra7.position'), description: t('chakras.chakra7.description') },
  ];

  const handleChakraClick = (num: number) => {
    setActiveChakra((prev) => (prev === num ? null : num));
  };

  const handleSilhouetteClick = (num: number) => {
    if (isMobile) {
      setSheetChakra(num);
    } else {
      handleChakraClick(num);
    }
  };

  const activeSheetChakra = chakras.find((c) => c.number === sheetChakra) || null;

  return (
    <>
      <section className="hero" style={{ paddingBottom: '0' }}>
        <div className="container">
          <h1 className="hero__title fade-in-up" style={{ fontSize: 'var(--font-size-2xl)' }}>
            {t('chakras.hero.title.prefix')}<span>{t('chakras.hero.title.highlight')}</span>
          </h1>
          <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
            {t('chakras.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div className="chakra-explorer">
            {/* Accordion list — left (desktop only) */}
            <div className="chakra-accordions">
              {chakras.map((chakra) => (
                <ChakraAccordion
                  key={chakra.number}
                  {...chakra}
                  active={activeChakra === chakra.number}
                  onClick={() => handleChakraClick(chakra.number)}
                />
              ))}
            </div>

            {/* Body silhouette — right on desktop, top on mobile */}
            <BodySilhouette
              activeChakra={activeChakra}
              onChakraClick={handleSilhouetteClick}
              chakras={chakras}
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <SectionHeader
            label={t('chakras.journey.label')}
            title={t('chakras.journey.title')}
            subtitle={t('chakras.journey.subtitle')}
          />
          <div style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--color-text-muted)', textAlign: 'center' }}>
            <p>
              {t('chakras.journey.text')}
            </p>
          </div>
        </div>
      </section>

      {/* Mobile bottom sheet */}
      <ChakraBottomSheet
        chakra={activeSheetChakra}
        onClose={() => setSheetChakra(null)}
      />
    </>
  );
}

export default Chakras;
