export default function Header({ total }) {
  return (
    <header className="hero">
      <div className="hero-inner">
        <img src="/capitan-cloud-logo.png" alt="Capitan Cloud" className="hero-logo" />
        <div className="hero-badge">⭐ Tutte le Recensioni sono verificate al 100% e pubblicamente disponibili</div>
        <h1 className="hero-title">
          Chi è davvero <span className="hero-accent">Capitan Cloud?</span>
        </h1>
        <p className="hero-sub">
          Oltre <strong>100+</strong> recensioni reali <em>(e sono solo una minima parte!)</em> da chi ha già seguito i miei corsi
        </p>
      </div>
    </header>
  );
}
