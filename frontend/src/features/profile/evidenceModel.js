import { evidenceFor, evidenceTypes, skillKey } from './profileModel.js'

export const maxAttachmentMiB = 10
const maxBytes = maxAttachmentMiB * 1024 * 1024
const formats = {
  'application/pdf': ['pdf'],
  'image/png': ['png'],
  'image/jpeg': ['jpg', 'jpeg'],
  'image/webp': ['webp'],
}
export const attachmentTypes = Object.keys(formats).join(',')
const checkedFiles = new WeakSet()

export async function checkImage(file) {
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const signature = String.fromCharCode(...bytes)
  const matches = {
    'image/png': signature.startsWith('\x89PNG\r\n\x1a\n'),
    'image/jpeg': signature.startsWith('\xff\xd8\xff'),
    'image/webp': signature.startsWith('RIFF') && signature.slice(8) === 'WEBP',
  }
  if (!matches[file.type]) return 'The image format does not match the file type.'
  const bitmap = await createImageBitmap(file)
  bitmap.close()
  return ''
}

// Check local presentation only. These checks cannot establish authenticity or file safety.
export async function checkAttachment(file) {
  const suffix = file.name.split('.').pop().toLowerCase()
  if (!file.name.includes('.') || !Object.hasOwn(formats, file.type) || !formats[file.type].includes(suffix)) {
    return 'Choose a PDF, JPEG, PNG or WebP with a matching extension.'
  }
  if (file.size > maxBytes) return `Choose a file up to ${maxAttachmentMiB} MiB.`
  if (!file.size) return 'This file is empty.'
  try {
    if (file.type === 'application/pdf') {
      const text = new TextDecoder('latin1').decode(await file.arrayBuffer())
      if (!/^%PDF-(1\.[0-7]|2\.0)\s/.test(text) || !/\b\d+\s+\d+\s+obj\b/.test(text) ||
          !/startxref\s+\d+\s+%%EOF\s*$/.test(text)) {
        return 'The PDF header or structure is invalid. Choose another PDF.'
      }
      if (/\/(JavaScript|JS|Launch|OpenAction|EmbeddedFile|RichMedia|XFA|AA)\b/i.test(text)) {
        return 'Choose a plain PDF without active content or embedded files.'
      }
    } else {
      const error = await checkImage(file)
      if (error) return error
    }
  } catch {
    return 'Cannot read this file. Choose another attachment.'
  }
  checkedFiles.add(file)
  return ''
}

export function validAttachment(file) {
  return checkedFiles.has(file) && file.size > 0 && file.size <= maxBytes
}

export function resourceLink(value, kind) {
  const raw = value?.trim()
  if (!raw || !/^https?:\/\/[^/]/i.test(raw) || /[\s\\\p{Cc}]/u.test(raw)) return null
  try {
    const url = new URL(raw)
    if (url.username || url.password || raw.split('/')[2].includes('@')) return null
    if (!url.hostname.includes('.') || url.hostname.split('.').some(label => !label)) return null
    if (kind === 'repository') {
      if (!/^https:\/\/(www\.)?github\.com\//i.test(raw) ||
          !['github.com', 'www.github.com'].includes(url.hostname) ||
          !/^\/[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?\/[\w.-]+\/?$/i.test(url.pathname) ||
          url.search || url.hash || raw.split('/').slice(3).join('/') !== url.pathname.slice(1)) return null
    }
    return url.href
  } catch {
    return null
  }
}

export function needsReview(item, skill) {
  return !skill.id || item.skillId !== skill.id || item.skillKey !== skillKey(skill.name)
}

export function evidenceErrors(item) {
  const errors = {}
  const { kind, title, description, url, localFile } = item
  if (!Object.hasOwn(evidenceTypes, kind)) return { kind: 'Unsupported evidence category.' }
  if (!title?.trim()) errors.title = 'Enter a title.'
  if (kind === 'certificate' && !item.issuer?.trim()) errors.issuer = 'Enter the issuing organization.'
  if (kind === 'repository' && !description?.trim()) errors.description = 'Describe your contribution.'
  if (kind === 'project' && !description?.trim()) errors.description = 'Describe the project.'
  if (kind === 'repository' && !resourceLink(url, kind)) {
    errors.url = 'Use an HTTPS repository link such as https://github.com/owner/repository.'
  } else if ((url?.trim() || kind === 'portfolio') && !resourceLink(url, kind)) {
    errors.url = 'Enter a complete HTTP or HTTPS URL without credentials.'
  }
  if (kind === 'certificate' && !validAttachment(localFile)) errors.file = 'Choose a valid certificate file.'
  if (kind === 'project' && !url?.trim() && !localFile) errors.file = 'Provide a project URL or a supporting file.'
  if (localFile && !validAttachment(localFile)) errors.file = 'Replace the invalid attachment.'
  return errors
}

export function complete(item, skill) {
  return Boolean(item.id && skill.name.trim()) && !needsReview(item, skill) && !Object.keys(evidenceErrors(item)).length
}

export function meetsRequirements(skill, publicOnly = false) {
  if (!skill.id || !skill.name?.trim() || !skill.evidence?.length) return false
  if (new Set(skill.evidence.map(item => item.id)).size !== skill.evidence.length) return false
  const items = publicOnly ? evidenceFor(skill, true) : skill.evidence
  return items.some(item => item.kind !== 'portfolio' && complete(item, skill))
}

export function evidenceStatus(skill) {
  if (!skill.evidence?.length) return 'Evidence required'
  return meetsRequirements(skill) ? 'Frontend evidence requirements met' : 'Evidence incomplete'
}

export function teachingLabel(skill) {
  if (!meetsRequirements(skill)) return 'Private draft · ' + evidenceStatus(skill)
  return meetsRequirements(skill, true) ? 'Evidence requirements met' : 'Evidence requirements met · Private only'
}

// Conservative preview for public sample profiles. Never publish an editable profile.
export function publicTeaching(profile) {
  const teaching = profile.teaching ?? []
  const ids = [...teaching, ...(profile.learning ?? [])].map(skill => skill.id)
  return teaching.filter(skill => ids.indexOf(skill.id) === ids.lastIndexOf(skill.id) &&
    meetsRequirements(skill, true)).map(({ id, name, description, proficiency, evidence }) => ({
    id, name, description, proficiency,
    evidence: evidenceFor({ id, name, evidence }, true)
      .filter(item => complete(item, { id, name }))
      .map(({ id, skillId, skillKey, kind, title, description, technologies, contribution, issuer, issueDate, url, audience }) =>
        ({ id, skillId, skillKey, kind, title, description, technologies, contribution, issuer, issueDate, audience,
          url: kind === 'certificate' ? undefined : url })),
  }))
}

// The local File is held only in memory. Preview URLs never enter the record.
export function draftEvidence(item, skill) {
  const record = Object.fromEntries(Object.entries(item).map(([key, value]) =>
    [key, typeof value === 'string' ? value.trim() : value]))
  return { ...record, skillId: skill.id, skillKey: skillKey(skill.name) }
}
