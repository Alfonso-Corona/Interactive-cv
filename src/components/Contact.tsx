import { useEffect, useRef, useState } from 'react'
import { profile, socials } from '../data/cv'
import type { SocialLink } from '../data/cv'
import { SectionHeading } from './SectionHeading'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
} from './icons'

type CopyState = 'idle' | 'copied' | 'error'

function SocialIcon({ icon }: { icon: SocialLink['icon'] }) {
  if (icon === 'github') return <GitHubIcon />
  return <LinkedInIcon />
}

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
              eyebrow="05 — Contact"
              title="Let's build something good."
              description="I'm open to senior frontend roles and interesting collaborations. Email is the quickest way to reach me."
              titleId="contact-title"
            />

            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRightIcon />
            </a>

            <div className="contact-actions">
              <button type="button" className="button ghost" onClick={copyEmail}>
                {copyState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'error'
                    ? 'Copy failed'
                    : 'Copy email'}
              </button>
            </div>

            <p className="copy-status" role="status" aria-live="polite">
              {copyState === 'copied' && 'Email address copied to clipboard.'}
              {copyState === 'error' && `Could not copy automatically — ${profile.email}`}
            </p>
          </div>

          <aside className="contact-side">
            <p className="contact-label">Elsewhere</p>
            <ul className="social-list">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${social.label} — ${social.handle}`}
                  >
                    <SocialIcon icon={social.icon} />
                    {social.label}
                    <span className="social-handle">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="contact-divider" />

            <p className="contact-label">Based in</p>
            <p className="contact-value">{profile.location}</p>
            <p className="contact-note">Remote-friendly · CET timezone</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
