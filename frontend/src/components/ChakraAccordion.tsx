import { useLanguage } from '../i18n/LanguageContext';

interface ChakraAccordionProps {
  name: string;
  number: number;
  color: string;
  sanskritName: string;
  bodyPosition: string;
  description: string;
  active: boolean;
  onClick: () => void;
}

const BIJA_MANTRAS: Record<number, string> = {
  1: '\u0932\u0902',
  2: '\u0935\u0902',
  3: '\u0930\u0902',
  4: '\u092F\u0902',
  5: '\u0939\u0902',
  6: '\u0950',
  7: '\u0950',
};

function ChakraAccordion({
  name,
  number,
  color,
  sanskritName,
  bodyPosition,
  description,
  active,
  onClick,
}: ChakraAccordionProps) {
  const { t } = useLanguage();
  const bija = BIJA_MANTRAS[number] || '';

  return (
    <div
      className={`chakra-accordion ${active ? 'chakra-accordion--active' : ''}`}
      style={{
        '--chakra-color': color,
        background: active ? color : undefined,
      } as React.CSSProperties}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
    >
      {/* Header — always visible */}
      <div className="chakra-accordion__header">
        <div className="chakra-accordion__dot" style={{ background: active ? '#fff' : color }} />
        <div className="chakra-accordion__title-group">
          <span className="chakra-accordion__name">{name}</span>
          <span className="chakra-accordion__sanskrit">{sanskritName}</span>
        </div>
        <span className="chakra-accordion__bija">{bija}</span>
        <svg
          className="chakra-accordion__chevron"
          width="18" height="18" viewBox="0 0 16 16"
          fill="none" stroke="currentColor" strokeWidth="1.5"
        >
          <path d="M4 6 L8 10 L12 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Body — expandable */}
      <div className="chakra-accordion__body">
        <div className="chakra-accordion__content">
          <p className="chakra-accordion__position">
            <span className="chakra-accordion__position-label">{t('chakras.position.label')}</span> {bodyPosition}
          </p>
          <p className="chakra-accordion__description">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default ChakraAccordion;
