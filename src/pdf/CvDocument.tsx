import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import type { ReactNode } from 'react'
import {
  certifications,
  education,
  experiences,
  languages,
  profile,
  profileBullets,
  projects,
  skillGroups,
} from '../data/cv'

const BLUE = '#1a56a0'
const LIGHT_BLUE = '#ebf0f8'
const TEXT = '#111111'
const MUTED = '#545454'
const ROLE_BLUE = '#1a56a0'

const styles = StyleSheet.create({
  page: {
    paddingTop: 50,
    paddingBottom: 40,
    paddingHorizontal: 50,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    color: TEXT,
    backgroundColor: '#ffffff',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: BLUE,
  },
  name: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 26,
    color: '#ffffff',
    textAlign: 'center',
  },
  role: {
    fontSize: 11.5,
    color: '#c7ddf7',
    marginTop: 5,
    textAlign: 'center',
  },
  contact: {
    fontSize: 9,
    color: '#ffffff',
    marginTop: 7,
    textAlign: 'center',
  },
  section: {
    marginTop: 15,
  },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    color: BLUE,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    paddingBottom: 4,
    marginBottom: 7,
    borderBottomWidth: 1,
    borderBottomColor: BLUE,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  bullet: {
    width: 15,
    fontSize: 9.5,
    color: TEXT,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
    lineHeight: 1.2,
  },
  project: {
    marginBottom: 6,
  },
  projectTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    marginBottom: 2.5,
  },
  skillRow: {
    flexDirection: 'row',
    paddingVertical: 3.5,
    paddingHorizontal: 8,
    marginBottom: 2,
    backgroundColor: LIGHT_BLUE,
  },
  skillLabel: {
    width: 125,
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: BLUE,
  },
  skillValue: {
    flex: 1,
    fontSize: 9,
  },
  job: {
    marginBottom: 10,
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  company: {
    flex: 1,
    paddingRight: 12,
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
  },
  dates: {
    fontSize: 8.5,
    color: MUTED,
    flexShrink: 0,
  },
  jobRole: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 9.5,
    color: ROLE_BLUE,
    marginTop: 2,
    marginBottom: 3,
  },
  techLine: {
    flexDirection: 'row',
    marginTop: 3,
  },
  techLabel: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 8.8,
    color: TEXT,
  },
  techValue: {
    flex: 1,
    fontFamily: 'Helvetica-Oblique',
    fontSize: 8.8,
    color: MUTED,
  },
  educationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  educationDegree: {
    flex: 1,
    paddingRight: 12,
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
  },
  educationSchool: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 9,
    color: MUTED,
    marginTop: 2,
  },
})

const skillLabels: Record<string, string> = {
  Lenguajes: 'Lenguajes',
  Frameworks: 'Frameworks',
  'Herramientas de desarrollo': 'Tools Dev',
  'Control de versiones': 'Control de Versiones',
  'Metodologías ágiles': 'Metodologías Ágiles',
  Idiomas: 'Idiomas',
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  )
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <View style={styles.bulletRow}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  )
}

export function CvDocument() {
  return (
    <Document
      title={`${profile.name} - CV`}
      author={profile.name}
      subject="Currículum"
      creator="Interactive CV"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          <Text style={styles.contact}>
            {profile.phone}  |  {profile.email}
          </Text>
        </View>

        <Section title="Perfil profesional">
          {profileBullets.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </Section>

        <Section title="Proyectos destacados">
          {projects.map((project) => (
            <View key={project.id} style={styles.project}>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Bullet>{project.description}</Bullet>
            </View>
          ))}
        </Section>

        <Section title="Habilidades técnicas">
          {skillGroups.map((group) => (
            <View key={group.title} style={styles.skillRow}>
              <Text style={styles.skillLabel}>
                {skillLabels[group.title] ?? group.title}
              </Text>
              <Text style={styles.skillValue}>
                {group.title === 'Idiomas'
                  ? languages
                      .map((language) => `${language.name} — ${language.level}`)
                      .join('  |  ')
                  : group.skills.join(', ')}
              </Text>
            </View>
          ))}
        </Section>

        <Section title="Certificaciones">
          {certifications.map((certification) => (
            <Bullet key={certification.name}>
              {certification.name} — {certification.issuer}
            </Bullet>
          ))}
        </Section>

        <Section title="Experiencia laboral">
          {experiences.map((experience) => (
            <View key={experience.id} style={styles.job}>
              <View style={styles.jobHeader}>
                <Text style={styles.company}>{experience.company}</Text>
                <Text style={styles.dates}>
                  {experience.start} – {experience.end}
                </Text>
              </View>
              <Text style={styles.jobRole}>{experience.role}</Text>
              <Bullet>{experience.summary}</Bullet>
              {experience.highlights.map((highlight) => (
                <Bullet key={highlight}>{highlight}</Bullet>
              ))}
              <View style={styles.techLine}>
                <Text style={styles.techLabel}>Entorno tecnológico: </Text>
                <Text style={styles.techValue}>{experience.stack.join(', ')}</Text>
              </View>
            </View>
          ))}
        </Section>

        <Section title="Formación académica">
          <View style={styles.educationHeader}>
            <Text style={styles.educationDegree}>{education.degree}</Text>
            <Text style={styles.dates}>{education.period}</Text>
          </View>
          <Text style={styles.educationSchool}>{education.school}</Text>
        </Section>
      </Page>
    </Document>
  )
}
