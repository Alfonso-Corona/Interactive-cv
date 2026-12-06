import { useEffect, useRef, useState } from 'react'
import { education, languages, profile } from '../data/cv'
import { SectionHeading } from './SectionHeading'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, PhoneIcon } from './icons'

type CopyState = 'idle' | 'copied' | 'error'

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    window.clearTimeout(timer.current)

    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }

    timer.current = window.setTimeout(() => setCopyState('idle'), 2400)
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-card">
          <div className="contact-main">
            <SectionHeading
              eyebrow="05 — Contacto"
              title="Contacto"
              description="Escríbeme por correo o llámame."
              titleId="contact-title"
            />

            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRightIcon />
            </a>

            <a
              className="contact-phone"
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            >
              <PhoneIcon />
              {profile.phone}
            </a>

            <div className="contact-actions">
              <button type="button" className="button ghost" onClick={copyEmail}>
                {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                {copyState === 'copied'
                  ? 'Copiado'
                  : copyState === 'error'
                    ? 'Error al copiar'
                    : 'Copiar correo'}
              </button>
            </div>

            <p className="copy-status" role="status" aria-live="polite">
              {copyState === 'copied' && 'Correo copiado al portapapeles.'}
              {copyState === 'error' && `No se pudo copiar: ${profile.email}`}
            </p>
          </div>

          <aside className="contact-side">
            <p className="contact-label">Formación</p>
            <p className="contact-value">{education.degree}</p>
            <p className="contact-note">
              {education.school} · {education.period}
            </p>

            <div className="contact-divider" />

            <p className="contact-label">Idiomas</p>
            <ul className="contact-list">
              {languages.map((language) => (
                <li key={language.name}>
                  <span>{language.name}</span>
                  <strong>{language.level}</strong>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
