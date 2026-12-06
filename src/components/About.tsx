import { facts, profile } from '../data/cv'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading eyebrow="01 — About" title="A little about me" titleId="about-title" />

        <div className="about-grid">
          <div className="about-copy">
            {profile.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="facts-card" aria-label="Quick facts">
            <h3>Quick facts</h3>
            <ul className="facts">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
