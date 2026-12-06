import { profile, stats } from '../data/cv'
import { ArrowDownIcon, MailIcon, PhoneIcon, PrinterIcon } from './icons'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            5 años de experiencia
          </p>

          <h1 id="hero-title">
            Hola, soy <span className="gradient-text">{profile.displayName}</span>.
            <br />
            {profile.role}.
          </h1>

          <p className="lead">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Ver proyectos
              <ArrowDownIcon />
            </a>
            <button type="button" className="button ghost" onClick={() => window.print()}>
              <PrinterIcon />
              Descargar CV
            </button>
          </div>

          <div className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-card" aria-label="Perfil profesional">
          <div className="profile-card">
            <div className="profile-top">
              <div className="avatar" aria-hidden="true">
                {profile.initials}
              </div>
              <span className="badge">Full Stack</span>
            </div>

            <p className="profile-name">{profile.name}</p>
            <p className="profile-role">{profile.role}</p>

            <ul className="profile-details">
              <li>
                <MailIcon />
                {profile.email}
              </li>
              <li>
                <PhoneIcon />
                {profile.phone}
              </li>
            </ul>

            <div className="profile-divider" />

            <p className="profile-label">Actualmente</p>
            <p className="profile-current">{profile.currently}</p>

            <div className="profile-stack">
              <span>TypeScript</span>
              <span>React</span>
              <span>LitElement</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
