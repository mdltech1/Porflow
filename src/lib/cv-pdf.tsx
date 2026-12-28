import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer"
import type { PortfolioData } from "@/db/schema"

const INDIGO = "#4F46E5"
const DARK = "#111827"
const MUTED = "#6B7280"
const LIGHT_BG = "#F9FAFB"
const BORDER = "#E5E7EB"

const s = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 9, color: DARK, backgroundColor: "#fff", paddingHorizontal: 40, paddingVertical: 36 },

  // Header
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, paddingBottom: 20, borderBottomWidth: 2, borderBottomColor: INDIGO },
  headerLeft: { flex: 1 },
  name: { fontSize: 24, fontFamily: "Helvetica-Bold", color: DARK, letterSpacing: -0.5 },
  profession: { fontSize: 12, fontFamily: "Helvetica-Bold", color: INDIGO, marginTop: 3 },
  bio: { fontSize: 8.5, color: MUTED, marginTop: 8, lineHeight: 1.6, maxWidth: 360 },
  headerRight: { alignItems: "flex-end", gap: 3 },
  contact: { fontSize: 8, color: MUTED },
  contactHighlight: { fontSize: 8, color: INDIGO },

  // Sections
  section: { marginBottom: 18 },
  sectionTitle: { fontSize: 10, fontFamily: "Helvetica-Bold", color: INDIGO, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10, paddingBottom: 4, borderBottomWidth: 1, borderBottomColor: BORDER },

  // Experience / Education
  item: { marginBottom: 10 },
  itemHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 2 },
  itemTitle: { fontSize: 9.5, fontFamily: "Helvetica-Bold", color: DARK },
  itemSubtitle: { fontSize: 8.5, color: MUTED, marginTop: 1 },
  itemDate: { fontSize: 8, color: MUTED, backgroundColor: LIGHT_BG, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  itemDesc: { fontSize: 8, color: MUTED, marginTop: 4, lineHeight: 1.6 },

  // Skills
  skillsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 5 },
  skillTag: { backgroundColor: LIGHT_BG, borderWidth: 1, borderColor: BORDER, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3, flexDirection: "row", alignItems: "center", gap: 5 },
  skillName: { fontSize: 8, fontFamily: "Helvetica-Bold", color: DARK },
  skillBar: { width: 30, height: 3, backgroundColor: BORDER, borderRadius: 2 },
  skillBarFill: { height: 3, backgroundColor: INDIGO, borderRadius: 2 },

  // Projects
  projectsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  projectCard: { width: "48%", backgroundColor: LIGHT_BG, borderWidth: 1, borderColor: BORDER, borderRadius: 6, padding: 10 },
  projectTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", color: DARK, marginBottom: 3 },
  projectDesc: { fontSize: 7.5, color: MUTED, lineHeight: 1.5, marginBottom: 6 },
  techWrap: { flexDirection: "row", flexWrap: "wrap", gap: 3 },
  techTag: { fontSize: 6.5, color: INDIGO, backgroundColor: "#EEF2FF", paddingHorizontal: 5, paddingVertical: 1.5, borderRadius: 3 },

  // Footer
  footer: { position: "absolute", bottom: 20, left: 40, right: 40, flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: BORDER, paddingTop: 8 },
  footerText: { fontSize: 7, color: MUTED },
})

type Props = { data: PortfolioData }

function formatDate(d: string | null | undefined) {
  if (!d) return "Présent"
  const [y, m] = d.split("-")
  if (!m) return d
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"]
  return `${months[(parseInt(m) || 1) - 1]} ${y}`
}

export function CVDocument({ data }: Props) {
  const { user, experiences, education, skills, projects } = data
  const hasExp = experiences.length > 0
  const hasEdu = education.length > 0
  const hasSkills = skills.length > 0
  const hasProjects = projects.length > 0

  return (
    <Document title={`CV — ${user.name}`} author="Portflow">
      <Page size="A4" style={s.page}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.headerLeft}>
            <Text style={s.name}>{user.name}</Text>
            {user.profession && <Text style={s.profession}>{user.profession}</Text>}
            {user.bio && <Text style={s.bio}>{user.bio}</Text>}
          </View>
          <View style={s.headerRight}>
            {user.email && <Text style={s.contactHighlight}>{user.email}</Text>}
            <Text style={s.contact}>Généré via Portflow</Text>
          </View>
        </View>

        {/* Expériences */}
        {hasExp && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Expériences</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={s.item}>
                <View style={s.itemHeader}>
                  <View>
                    <Text style={s.itemTitle}>{exp.role}</Text>
                    <Text style={s.itemSubtitle}>{exp.company}</Text>
                  </View>
                  <Text style={s.itemDate}>{formatDate(exp.startDate)} — {formatDate(exp.endDate)}</Text>
                </View>
                {exp.description && <Text style={s.itemDesc}>{exp.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Formation */}
        {hasEdu && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Formation</Text>
            {education.map((edu) => (
              <View key={edu.id} style={s.item}>
                <View style={s.itemHeader}>
                  <View>
                    <Text style={s.itemTitle}>{edu.degree}{edu.field ? ` — ${edu.field}` : ""}</Text>
                    <Text style={s.itemSubtitle}>{edu.school}</Text>
                  </View>
                  <Text style={s.itemDate}>{formatDate(edu.startDate)} — {formatDate(edu.endDate)}</Text>
                </View>
                {edu.description && <Text style={s.itemDesc}>{edu.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Compétences */}
        {hasSkills && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Compétences</Text>
            <View style={s.skillsGrid}>
              {skills.map((skill) => (
                <View key={skill.id} style={s.skillTag}>
                  <Text style={s.skillName}>{skill.name}</Text>
                  <View style={s.skillBar}>
                    <View style={[s.skillBarFill, { width: (skill.level / 100) * 30 }]} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Projets */}
        {hasProjects && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Projets</Text>
            <View style={s.projectsGrid}>
              {projects.slice(0, 6).map((project) => (
                <View key={project.id} style={s.projectCard}>
                  <Text style={s.projectTitle}>{project.title}</Text>
                  {project.description && (
                    <Text style={s.projectDesc}>{project.description.slice(0, 120)}{project.description.length > 120 ? "…" : ""}</Text>
                  )}
                  {project.technologies.length > 0 && (
                    <View style={s.techWrap}>
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Text key={tech} style={s.techTag}>{tech}</Text>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Footer */}
        <View style={s.footer} fixed>
          <Text style={s.footerText}>{user.name} — CV généré par Portflow</Text>
          <Text style={s.footerText} render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>

      </Page>
    </Document>
  )
}
