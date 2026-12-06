import { useMemo, useState } from 'react'
import { projects } from '../data/cv'
import { SectionHeading } from './SectionHeading'

const ALL = 'Todos'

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
          eyebrow="04 — Proyectos"
          title="Proyectos destacados"
          description="Aplicaciones y plataformas que he desarrollado. Filtra por tecnología para explorar."
          titleId="projects-title"
        />

        <div className="filters" role="group" aria-label="Filtrar proyectos por tecnología">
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
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="chip-list">
                {project.tags.map((tag) => (
                  <li className="chip" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="empty-state">No hay proyectos con ese filtro.</p>
        )}
      </div>
    </section>
  )
}
