export const academicFields = {
  college: 'College or university', department: 'Department', degree: 'Degree or programme', year: 'Year of study',
}
export const professionalLinks = { github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfolio' }
export const evidenceTypes = {
  certificate: 'Certificate', repository: 'GitHub repository', project: 'Completed project', portfolio: 'Optional portfolio',
}
export const completionFields = { fullName: 'Full name', bio: 'Biography', college: 'College', department: 'Department' }

export function skillKey(value) {
  return value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase()
}

export function evidenceFor(skill, publicOnly) {
  if (!skill.id) return []
  return skill.evidence.filter(item => {
    if (!item.id || item.skillId !== skill.id || !Object.hasOwn(evidenceTypes, item.kind) || !item.title?.trim()) return false
    if (!publicOnly) return true
    // Public projections may omit the editor's name snapshot.
    return item.audience === 'public' && (item.skillKey === undefined || item.skillKey === skillKey(skill.name))
  })
}

export function safeLink(value, field) {
  if (!value || !/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return null
  try {
    const url = new URL(value)
    if (url.username || url.password || value.split('/')[2].includes('@') ||
        /[\p{Cc}]/u.test(value) || !url.hostname.includes('.') || url.hostname.split('.').some(label => !label)) return null
    const host = url.hostname.replace(/^www\./, '')
    if (field === 'github' && host !== 'github.com') return null
    if (field === 'linkedin' && host !== 'linkedin.com') return null
    if (field !== 'portfolio' && url.pathname === '/') return null
    return url.href
  } catch {
    return null
  }
}

export function checkProfile(profile) {
  const errors = {}
  if (!profile.fullName.trim()) errors.fullName = 'Enter your full name.'
  for (const [field, label] of Object.entries(professionalLinks)) {
    const value = profile[field].trim()
    if (value && !safeLink(value, field)) {
      errors[field] = field === 'portfolio' ? 'Enter a full HTTP or HTTPS URL.' :
        `Enter your ${label} profile URL, including the profile path on ${field}.com.`
    }
  }
  const ids = new Set()
  for (const group of ['teaching', 'learning']) {
    const seen = new Set()
    for (const skill of profile[group]) {
      const name = skillKey(skill.name)
      if (!name) errors[skill.id] = 'Name the skill or remove this entry.'
      else if (seen.has(name)) errors[skill.id] = 'This skill is already in this list.'
      if (!skill.id || ids.has(skill.id)) errors[skill.id] = 'Skill identifier conflict. Reload the saved profile before editing.'
      ids.add(skill.id)
      seen.add(name)
    }
  }
  return errors
}

function trimFields(record) {
  return Object.fromEntries(Object.entries(record).map(([key, value]) =>
    [key, typeof value === 'string' ? value.trim() : value]))
}

export function cleanProfile(profile) {
  return {
    ...trimFields(profile),
    teaching: profile.teaching.map(trimFields),
    learning: profile.learning.map(trimFields),
  }
}
