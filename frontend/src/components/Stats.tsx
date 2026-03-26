const stats = [
  { value: '12K+', label: 'Paare' },
  { value: '98%', label: 'Zufriedenheit' },
  { value: '2.4M', label: 'Check-ins' },
  { value: '4.9', label: 'App Store' },
];

function Stats() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="stats">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <div className="stat__value">{stat.value}</div>
              <div className="stat__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
