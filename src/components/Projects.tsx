import { useMemo, useState } from 'react'
import { projects } from '../data/cv'
import { SectionHeading } from './SectionHeading'
import { ArrowUpRightIcon } from './icons'

const ALL = 'All'

export function Projects() {
  const [filter, setFilter] = useState(ALL)

  const tags = useMemo(
    () => [ALL, ...Array.from(new Set(projects.flatMap((project) => project.tags)))],
    [],
  )

  const visibleProjects =
    filter === ALL ? projects : projects.filter((project) => project.tags.includes(filter))

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="04 — Projects"
          title="Selected work"
          description="A mix of product work and side projects. Filter by technology to narrow things down."
          titleId="projects-title"
        />

        <div className="filters" role="group" aria-label="Filter projects by technology">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="filter"
              aria-pressed={filter === tag}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="project-grid" key={filter}>
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-top">
                <h3>{project.title}</h3>
                <span className="project-year">{project.year}</span>
              </div>

              <p>{project.description}</p>

              <div className="project-footer">
                <ul className="chip-list">
                  {project.tags.map((tag) => (
                    <li className="chip" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                {project.url && (
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title}`}
                  >
                    View
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="empty-state">No projects match that filter.</p>
        )}
      </div>
    </section>
  )
}
