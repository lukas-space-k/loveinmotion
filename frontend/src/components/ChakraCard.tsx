interface ChakraCardProps {
  name: string;
  number: number;
  color: string;
  sanskritName: string;
  bodyPosition: string;
  bija?: string;
  description?: string;
  detail?: boolean;
  active?: boolean;
  onClick?: () => void;
}

// Bija (seed) mantras for each chakra
const BIJA_MANTRAS: Record<number, string> = {
  1: '\u0932\u0902',
  2: '\u0935\u0902',
  3: '\u0930\u0902',
  4: '\u092F\u0902',
  5: '\u0939\u0902',
  6: '\u0950',
  7: '\u0950',
};

function ChakraCard({
  name,
  number,
  color,
  sanskritName,
  bodyPosition,
  bija,
  description,
  detail = false,
  active = false,
  onClick,
}: ChakraCardProps) {
  const bijaMantra = bija || BIJA_MANTRAS[number] || '';

  return (
    <div
      className={`chakra-card ${detail ? 'chakra-card--detail' : ''} ${active ? 'chakra-card--active' : ''}`}
      style={{ background: color }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
    >
      {/* Decorative symbol area */}
      <div className="chakra-card__symbol chakra-card__symbol--fallback">
        <span className="chakra-card__bija">{bijaMantra}</span>
      </div>

      {/* Info */}
      <div className="chakra-card__info">
        <span className="chakra-card__number">Chakra {number}</span>
        <h3 className="chakra-card__name">{name}</h3>
        <span className="chakra-card__sanskrit">{sanskritName}</span>
        <span className="chakra-card__position">{bodyPosition}</span>
        {detail && description && (
          <p className="chakra-card__description">{description}</p>
        )}
      </div>
    </div>
  );
}

export default ChakraCard;
