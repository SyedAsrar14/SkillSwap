export const academicFields = {
  college: 'College or university', department: 'Department', degree: 'Degree or programme', year: 'Year of study',
}
export const professionalLinks = { github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfolio' }
export const evidenceTypes = {
  certificate: 'Certificate', repository: 'GitHub repository', project: 'Completed project', portfolio: 'Optional portfolio',
}
export const completionFields = { fullName: 'Full name', bio: 'Biography', college: 'College', department: 'Department' }

export function evidenceFor(skill, publicOnly) {
  return skill.evidence.filter(item =>
    Object.hasOwn(evidenceTypes, item.kind) && item.title?.trim() && (!publicOnly || item.audience === 'public'))
}

// An item can be displayed without establishing qualification. A portfolio is supplementary.
export function evidenceLabel(items) {
  return items.some(item => item.kind !== 'portfolio') ? 'Evidence present' : 'Evidence required'
}

export function safeLink(value, field) {
  if (!value || !/^https?:\/\//i.test(value) || /[\s\\]/.test(value)) return null
  try {
    const url = new URL(value)
    if (url.username || url.password || !url.hostname.includes('.')) return null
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
  for (const group of ['teaching', 'learning']) {
    const seen = new Set()
    for (const skill of profile[group]) {
      const name = skill.name.trim().replace(/\s+/g, ' ').normalize('NFKC').toLowerCase()
      if (!name) errors[skill.id] = 'Name the skill or remove this entry.'
      else if (seen.has(name)) errors[skill.id] = 'This skill is already in this list.'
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
