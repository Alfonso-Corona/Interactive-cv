import { useState } from 'react'
import { profile, stats } from '../data/cv'
import { downloadCv } from '../lib/downloadCv'
import { useTitleLight } from '../hooks/useTitleLight'
import { ArrowDownIcon, DownloadIcon, MailIcon, PhoneIcon } from './icons'

type DownloadState = 'idle' | 'working' | 'error'

export function Hero() {
  const [downloadState, setDownloadState] = useState<DownloadState>('idle')
  const titleRef = useTitleLight<HTMLDivElement>()

  async function handleDownload() {
    if (downloadState === 'working') return

    setDownloadState('working')

    try {
      await downloadCv()
      setDownloadState('idle')
    } catch (error) {
      console.error('No se pudo generar el PDF', error)
      setDownloadState('error')
      window.setTimeout(() => setDownloadState('idle'), 3000)
    }
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            5 años de experiencia
          </p>

          <div className="hero-title" ref={titleRef}>
            <span className="title-aura" aria-hidden="true" />
            <h1 id="hero-title">
              <span className="title-line">
                Hola, soy <span className="gradient-text">{profile.displayName}</span>.
              </span>{' '}
              <span className="title-line">{profile.role}.</span>
            </h1>
            <span className="title-spark title-spark-1" aria-hidden="true" />
            <span className="title-spark title-spark-2" aria-hidden="true" />
            <span className="title-spark title-spark-3" aria-hidden="true" />
          </div>

          <p className="lead">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Ver proyectos
              <ArrowDownIcon />
            </a>
            <button
              type="button"
              className="button ghost"
              onClick={handleDownload}
              disabled={downloadState === 'working'}
              aria-busy={downloadState === 'working'}
            >
              <DownloadIcon />
              {downloadState === 'working'
                ? 'Generando PDF…'
                : downloadState === 'error'
                  ? 'Error, intenta de nuevo'
                  : 'Descargar CV'}
            </button>
            <span className="visually-hidden" role="status" aria-live="polite">
              {downloadState === 'working' && 'Generando PDF.'}
              {downloadState === 'error' && 'No se pudo generar el PDF. Intenta de nuevo.'}
            </span>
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
