import { profile, stats } from '../data/cv'
import { ArrowDownIcon, MailIcon, MapPinIcon, PrinterIcon } from './icons'

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 id="hero-title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
            <br />
            I build thoughtful web experiences.
          </h1>

          <p className="lead">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              View my work
              <ArrowDownIcon />
            </a>
            <button type="button" className="button ghost" onClick={() => window.print()}>
              <PrinterIcon />
              Download CV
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

        <aside className="hero-card" aria-label="Profile at a glance">
          <div className="profile-card">
            <div className="profile-top">
              <div className="avatar" aria-hidden="true">
                {profile.initials}
              </div>
              <span className="badge">Frontend</span>
            </div>

            <p className="profile-name">{profile.name}</p>
            <p className="profile-role">{profile.role}</p>

            <ul className="profile-details">
              <li>
                <MapPinIcon />
                {profile.location}
              </li>
              <li>
                <MailIcon />
                {profile.email}
              </li>
            </ul>

            <div className="profile-divider" />

            <p className="profile-label">Currently</p>
            <p className="profile-current">{profile.currently}</p>

            <div className="profile-stack">
              <span>TypeScript</span>
              <span>React</span>
              <span>Design systems</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
