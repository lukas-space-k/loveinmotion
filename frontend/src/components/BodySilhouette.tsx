interface BodySilhouetteProps {
  activeChakra: number | null;
  onChakraClick: (num: number) => void;
  chakras: Array<{ number: number; color: string; name: string }>;
}

// Chakra positions as % of the image-wrapper (visible cropped area)
// Image: 930x1938, scaled 150% wide, showing ~top 62% before fade
// Positions calibrated to the yoga illustration anatomy
const CHAKRA_POSITIONS: Record<number, { top: number; left: number }> = {
  7: { top: 4, left: 50 },      // Crown — top of head
  6: { top: 10, left: 50 },     // Third Eye — forehead/brow
  5: { top: 22, left: 50 },     // Throat — neck
  4: { top: 32, left: 50 },     // Heart — mid chest
  3: { top: 40, left: 50 },     // Solar Plexus — upper belly
  2: { top: 49, left: 50 },     // Sacral — below navel
  1: { top: 57, left: 50 },     // Root — pelvis
};

function BodySilhouette({ activeChakra, onChakraClick, chakras }: BodySilhouetteProps) {
  const getColor = (num: number) => chakras.find((c) => c.number === num)?.color || '#ccc';

  return (
    <div className="body-silhouette">
      <div className="body-silhouette__container">
        {/* The illustration — zoomed in, cropped below hands */}
        <div className="body-silhouette__image-wrapper">
          <img
            src="/images/Anatomy Graphic.png"
            alt="Meditation figure"
            className="body-silhouette__image"
            draggable={false}
          />
          {/* Gradient fade at bottom */}
          <div className="body-silhouette__fade" />
        </div>

        {/* Energy channel line */}
        <div className="body-silhouette__channel" />

        {/* Chakra points overlay */}
        {Object.entries(CHAKRA_POSITIONS).map(([numStr, pos]) => {
          const num = parseInt(numStr);
          const color = getColor(num);
          const isActive = activeChakra === num;
          const chakra = chakras.find((c) => c.number === num);

          return (
            <div
              key={num}
              className={`body-silhouette__point ${isActive ? 'body-silhouette__point--active' : ''}`}
              style={{
                top: `${pos.top}%`,
                left: `${pos.left}%`,
                '--point-color': color,
              } as React.CSSProperties}
              onClick={() => onChakraClick(num)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChakraClick(num); } }}
            >
              {/* Outer glow */}
              <span
                className="body-silhouette__glow"
                style={{ background: color }}
              />

              {/* Pulse ring */}
              {isActive && (
                <span
                  className="body-silhouette__pulse-ring"
                  style={{ borderColor: color }}
                />
              )}

              {/* Main dot */}
              <span
                className="body-silhouette__dot"
                style={{ background: color }}
              />

              {/* Core */}
              <span className="body-silhouette__core" />

              {/* Label */}
              {isActive && chakra && (
                <span
                  className="body-silhouette__label"
                  style={{ color }}
                >
                  {chakra.name}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BodySilhouette;
