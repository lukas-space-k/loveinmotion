function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero__title fade-in-up">
          Love<span>In</span>Motion
        </h1>
        <p className="hero__subtitle fade-in-up fade-in-up-delay-1">
          Beziehungen bewusst gestalten. Gemeinsam wachsen.
          Eure Verbindung verdient die beste Plattform.
        </p>
        <div className="hero__actions fade-in-up fade-in-up-delay-2">
          <button className="btn btn-accent btn-lg">Jetzt starten</button>
          <button className="btn btn-outline btn-lg">Mehr erfahren</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
