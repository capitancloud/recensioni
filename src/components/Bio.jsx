const stats = [
  { value: '100.000', label: 'Studenti iscritti' },
  { value: '5.000+', label: 'Recensioni totali' },
  { value: '10.000+', label: 'Iscritti community' },
  { value: '60+', label: 'Video corsi' },
];

const roles = [
  'Cloud Computing Expert',
  'DevSecOps & Cloud Architect',
  'Ethical Hacker',
  'CyberSecurity Trainer',
  'TOP Instructor Udemy',
];

export default function Bio() {
  return (
    <section className="bio-section">
      <div className="bio-inner">
        <div className="bio-main">
          <div className="bio-photo-wrap">
            <img src="/eugenio-fontana.png" alt="Eugenio Fontana" className="bio-photo" />
            <div className="bio-photo-glow" />
          </div>

          <div className="bio-right">
            <div className="bio-roles">
              {roles.map((r) => (
                <span key={r} className="bio-role-tag">{r}</span>
              ))}
            </div>
            <div className="bio-content">
              <p className="bio-text">
                Sono <strong>Eugenio Fontana</strong>, conosciuto online come{' '}
                <em>Capitan Cloud</em> — esperto di <strong>Cloud Computing</strong>,
                DevSecOps e Cloud Architecture, fondatore di <strong>CapitanCloud.it</strong>,
                il progetto dedicato ad aiutare gli studenti a ottenere certificazioni cloud
                riconosciute nel settore (AWS, Azure, Google Cloud) e costruire una carriera
                solida nel mondo del cloud.
              </p>
              <p className="bio-text">
                Ho formato oltre <strong>100.000 studenti</strong> su cloud computing, sicurezza
                informatica ed ethical hacking. Ho lavorato come consulente per realtà internazionali,
                sono fondatore della community <strong>"Ethical Hacker Italiani"</strong> — la più
                grande in Italia con oltre 10.000 iscritti — e ho pubblicato articoli su riviste
                specializzate come <em>Hacker Journal</em>, partecipando come speaker a eventi e
                congressi di CyberSecurity in tutta Italia.
              </p>
            </div>
          </div>
        </div>

        <div className="bio-super-box">
          <div className="bio-super-glow" />
          <div className="bio-super-header">
            <span className="bio-super-new">🔥 NUOVO PERCORSO</span>
            <span className="bio-super-icon">🤖</span>
          </div>
          <h3 className="bio-super-title">
            Esperto di Programmazione &amp; AI‑Assisted Coding
          </h3>
          <p className="bio-super-desc">
            Oltre al cloud, Eugenio è riconosciuto come punto di riferimento nella{' '}
            <strong>programmazione assistita dall'Intelligenza Artificiale</strong>.
            È il fondatore di{' '}
            <strong className="bio-super-highlight">SUPER PROGRAMMATORE</strong> — il percorso
            formativo che sta rivoluzionando il modo di imparare a programmare in Italia e
            sta riscuotendo un <strong>enorme successo</strong>.
          </p>
          <p className="bio-super-desc">
            Grazie a questo metodo innovativo, anche chi{' '}
            <strong>non ha mai scritto una riga di codice</strong> riesce a creare le proprie
            applicazioni reali, sfruttando il potere dell'AI come co‑pilota di sviluppo.
          </p>
          <div className="bio-super-pills">
            <span className="bio-super-pill">💻 Programmazione con AI</span>
            <span className="bio-super-pill">🚀 Da zero a sviluppatore</span>
            <span className="bio-super-pill">🛠️ App reali in tempi record</span>
          </div>
          <a
            href="https://superprogrammatore.it/"
            target="_blank"
            rel="noopener noreferrer"
            className="bio-super-cta"
          >
            Scopri Super Programmatore →
          </a>
        </div>

        <div className="bio-cert-banner">
          <span className="bio-cert-icon">🏆</span>
          <div className="bio-cert-text">
            <strong>450+ studenti</strong> hanno già ottenuto la loro certificazione Cloud
            grazie ai miei percorsi formativi
          </div>
          <span className="bio-cert-badge">AWS · Azure · Google Cloud</span>
        </div>

        <div className="bio-stats">
          {stats.map((s) => (
            <div key={s.label} className="bio-stat">
              <span className="bio-stat-value">{s.value}</span>
              <span className="bio-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
