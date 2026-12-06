import { useState } from 'react'
import { experiences } from '../data/cv'
import { SectionHeading } from './SectionHeading'
import { ChevronDownIcon } from './icons'

export function Experience() {
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null)

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          eyebrow="02 — Experience"
          title="Where I've worked"
          description="A few roles that shaped how I build products. Expand any entry for the details."
          titleId="experience-title"
        />

        <ol className="experience-list">
          {experiences.map((experience) => {
            const isOpen = openId === experience.id
            const panelId = `experience-panel-${experience.id}`

            return (
              <li key={experience.id} className="experience-item">
                <article className="exp-card" data-open={isOpen}>
                  <h3 className="exp-heading">
                    <button
                      type="button"
                      className="exp-toggle"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : experience.id)}
                    >
                      <span className="exp-title">
                        <span className="exp-role">{experience.role}</span>
                        <span className="exp-company">
                          {experience.company} <span aria-hidden="true">·</span>{' '}
                          {experience.location}
                        </span>
                      </span>
                      <span className="exp-meta">
                        <span className="exp-period">
                          {experience.start} — {experience.end}
                        </span>
                        <ChevronDownIcon className="chevron" />
                      </span>
                    </button>
                  </h3>

                  <div
                    className="exp-panel"
                    id={panelId}
                    data-open={isOpen}
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                  >
                    <div className="exp-panel-inner">
                      <div className="exp-body">
                        <p className="exp-summary">{experience.summary}</p>

                        <ul className="highlights">
                          {experience.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>

                        <ul className="stack" aria-label={`${experience.company} tech stack`}>
                          {experience.stack.map((tech) => (
                            <li className="chip" key={tech}>
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
