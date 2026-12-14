import { jsPDF } from 'jspdf'
import { cv } from '../data/content'
import { buildCvModel } from './cvModel'

/**
 * Builds a single-column, plain-text PDF (real selectable text, standard
 * headings, no images/tables/icons) so Applicant Tracking Systems parse it well.
 */
export function downloadCv() {
  const m = buildCvModel()
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const W = doc.internal.pageSize.getWidth()
  const H = doc.internal.pageSize.getHeight()
  const M = 48
  const maxW = W - M * 2
  let y = M

  const ensure = (h: number) => {
    if (y + h > H - M) {
      doc.addPage()
      y = M
    }
  }

  const line = (
    text: string,
    size: number,
    style: 'normal' | 'bold' | 'italic' = 'normal',
    indent = 0,
    gray = 0,
  ) => {
    doc.setFont('helvetica', style)
    doc.setFontSize(size)
    doc.setTextColor(gray)
    const lh = size * 1.35
    const rows = doc.splitTextToSize(text, maxW - indent) as string[]
    rows.forEach((r) => {
      ensure(lh)
      doc.text(r, M + indent, y + size)
      y += lh
    })
  }

  const titleRow = (left: string, right: string) => {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(0)
    const rightW = right ? doc.getTextWidth(right) + 12 : 0
    const rows = doc.splitTextToSize(left, maxW - rightW) as string[]
    const lh = 10.5 * 1.35
    ensure(lh * rows.length)
    rows.forEach((r, i) => {
      doc.text(r, M, y + 10.5)
      if (i === 0 && right) {
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(90)
        doc.text(right, W - M, y + 10.5, { align: 'right' })
        doc.setFont('helvetica', 'bold')
        doc.setTextColor(0)
      }
      y += lh
    })
  }

  const heading = (t: string) => {
    y += 10
    ensure(28)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(0)
    doc.text(t, M, y + 11)
    y += 15
    doc.setDrawColor(150)
    doc.setLineWidth(0.5)
    doc.line(M, y, W - M, y)
    y += 6
  }

  // header
  line(m.name, 22, 'bold')
  line(m.headline, 11, 'normal', 0, 80)
  line(m.contact.join('  |  '), 9.5, 'normal', 0, 60)

  heading('SUMMARY')
  line(m.summary, 10)
  line(`Interests: ${m.interests}`, 10, 'italic', 0, 70)

  heading('EDUCATION')
  m.education.forEach((e) => {
    titleRow(e.title, e.period)
    line(e.detail, 9.5, 'italic', 0, 80)
    y += 3
  })

  heading('SKILLS')
  m.skills.forEach((s) => line(`${s.label}: ${s.items}`, 10))

  if (m.experience.length) {
    heading('EXPERIENCE')
    m.experience.forEach((e) => {
      titleRow(e.title, e.period)
      line(e.place, 9.5, 'italic', 0, 80)
      e.bullets.forEach((b) => line(`•  ${b}`, 10, 'normal', 8))
      y += 3
    })
  }

  if (m.projects.length) {
    heading('PROJECTS')
    m.projects.forEach((p) => {
      titleRow(p.title, '')
      line(p.detail, 10)
      line(`Tech: ${p.tech}`, 9.5, 'italic', 0, 80)
      y += 3
    })
  }

  if (m.achievements.length) {
    heading('ACHIEVEMENTS')
    m.achievements.forEach((a) => line(`•  ${a}`, 10, 'normal', 8))
  }

  if (m.certifications.length) {
    heading('CERTIFICATIONS AND COURSES')
    m.certifications.forEach((c) => line(`•  ${c}`, 10, 'normal', 8))
  }

  heading('LINKS')
  m.links.forEach((l) => line(`${l.label}: ${l.url}`, 10))

  doc.setProperties({
    title: `${m.name} - CV`,
    subject: 'Curriculum Vitae',
    author: m.name,
    keywords: 'B.Tech, CSE, AI/ML, Software Developer, JavaScript, TypeScript, React, Node.js, Python',
  })
  doc.save(cv.fileName)
}
