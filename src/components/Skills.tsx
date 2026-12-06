import { skillGroups } from '../data/cv'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="03 — Skills"
          title="Tools I reach for"
          description="The stack I know well, plus the craft skills that shape how I work."
          titleId="skills-title"
        />

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <ul className="chip-list">
                {group.skills.map((skill) => (
                  <li className="chip" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
