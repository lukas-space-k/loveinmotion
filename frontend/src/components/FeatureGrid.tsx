const features = [
  {
    icon: '💬',
    iconClass: 'card__icon--accent',
    title: 'Tägliche Check-ins',
    text: 'Kurze, geführte Fragen die euch helfen, verbunden zu bleiben — auch an stressigen Tagen.',
  },
  {
    icon: '🎯',
    iconClass: 'card__icon--blue',
    title: 'Gemeinsame Ziele',
    text: 'Definiert und verfolgt eure Beziehungsziele zusammen. Feiert Meilensteine gemeinsam.',
  },
  {
    icon: '📊',
    iconClass: 'card__icon--green',
    title: 'Stimmungs-Tracking',
    text: 'Versteht Muster in eurer Beziehungsdynamik durch sanftes, tägliches Tracking.',
  },
  {
    icon: '💡',
    iconClass: 'card__icon--purple',
    title: 'Date-Night Ideen',
    text: 'Personalisierte Vorschläge für Quality Time — abgestimmt auf eure Interessen.',
  },
];

function FeatureGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__label">Features</span>
          <h2 className="section__title">Alles für eure Verbindung</h2>
          <p className="section__subtitle">
            Werkzeuge die euch helfen, eure Beziehung bewusst und liebevoll zu gestalten.
          </p>
        </div>
        <div className="grid grid-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`card fade-in-up fade-in-up-delay-${index + 1}`}
            >
              <div className={`card__icon ${feature.iconClass}`}>
                {feature.icon}
              </div>
              <h4 className="card__title">{feature.title}</h4>
              <p className="card__text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureGrid;
