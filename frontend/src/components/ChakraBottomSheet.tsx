import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface ChakraBottomSheetProps {
  chakra: {
    name: string;
    number: number;
    color: string;
    sanskritName: string;
    bodyPosition: string;
    description: string;
  } | null;
  onClose: () => void;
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

function ChakraBottomSheet({ chakra, onClose }: ChakraBottomSheetProps) {
  const { t } = useLanguage();
  const sheetRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ y: number; time: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const scrollY = useRef(0);

  // Animate in when chakra changes
  useEffect(() => {
    if (chakra) {
      // Small delay so the transition triggers
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      setTranslateY(0);
    } else {
      setVisible(false);
    }
  }, [chakra]);

  // Lock page scroll when open, restore position on close
  useEffect(() => {
    if (chakra) {
      scrollY.current = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY.current}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY.current);
    }
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
    };
  }, [chakra]);

  const dismiss = () => {
    setVisible(false);
    setTimeout(onClose, 300);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    dragStart.current = { y: e.touches[0].clientY, time: Date.now() };
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragStart.current) return;
    const dy = e.touches[0].clientY - dragStart.current.y;
    // Only allow dragging down
    if (dy > 0) {
      setTranslateY(dy);
    }
  };

  const handleTouchEnd = () => {
    if (!dragStart.current) return;
    const elapsed = Date.now() - dragStart.current.time;
    const velocity = translateY / Math.max(elapsed, 1);

    // Dismiss if dragged far enough or fast swipe
    if (translateY > 120 || velocity > 0.5) {
      dismiss();
    } else {
      setTranslateY(0);
    }
    setIsDragging(false);
    dragStart.current = null;
  };

  if (!chakra) return null;

  const bija = BIJA_MANTRAS[chakra.number] || '';

  return (
    <div
      className={`bottom-sheet-overlay ${visible ? 'bottom-sheet-overlay--visible' : ''}`}
      onClick={dismiss}
      onTouchMove={(e) => e.preventDefault()}
    >
      <div
        ref={sheetRef}
        className="bottom-sheet"
        style={{
          transform: visible ? `translateY(${translateY}px)` : 'translateY(100%)',
          transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)',
          '--sheet-color': chakra.color,
        } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Drag handle */}
        <div className="bottom-sheet__handle">
          <div className="bottom-sheet__handle-bar" />
        </div>

        {/* Header */}
        <div className="bottom-sheet__header">
          <div className="bottom-sheet__dot" style={{ background: chakra.color }} />
          <div className="bottom-sheet__title-group">
            <span className="bottom-sheet__name">{chakra.name}</span>
            <span className="bottom-sheet__sanskrit">{chakra.sanskritName}</span>
          </div>
          <span className="bottom-sheet__bija" style={{ color: chakra.color }}>{bija}</span>
        </div>

        {/* Content */}
        <div className="bottom-sheet__content">
          <p className="bottom-sheet__position">
            <span className="bottom-sheet__position-label">{t('chakras.position.label')}</span> {chakra.bodyPosition}
          </p>
          <p className="bottom-sheet__description">{chakra.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ChakraBottomSheet;
