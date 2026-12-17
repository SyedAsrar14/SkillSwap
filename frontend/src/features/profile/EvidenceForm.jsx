import { useEffect, useRef, useState } from 'react'
import { Button, Input } from '../../components/Foundation.jsx'
import { evidenceTypes } from './profileModel.js'
import { AttachmentPreview } from './EvidenceDetails.jsx'
import {
  attachmentTypes, checkAttachment, draftEvidence, evidenceErrors,
  maxAttachmentMiB, needsReview, resourceLink,
} from './evidenceModel.js'

const categories = {
  certificate: { title: 'Certificate title', link: 'Credential verification URL (optional)' },
  repository: { title: 'Repository title', link: 'GitHub repository URL' },
  project: { title: 'Project title', link: 'Project URL' },
  portfolio: { title: 'Portfolio title', link: 'Portfolio URL' },
}

function FileField({ item, update, error, checking, setCheck }) {
  const request = useRef(0)
  useEffect(() => () => { request.current++ }, [])
  async function select(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    const current = ++request.current
    setCheck({ pending: true })
    const problem = await checkAttachment(file)
    if (request.current !== current) return
    setCheck({ error: problem })
    if (!problem) update({ localFile: file, attachmentKey: crypto.randomUUID() })
  }
  function clear() {
    request.current++
    if (!error && !checking) update({ localFile: null, attachmentKey: null })
    setCheck({})
    document.getElementById('evidence-file').focus()
  }
  return <div className="attachment-field">
    <label htmlFor="evidence-file">{item.localFile ? 'Replace file' :
      item.kind === 'certificate' ? 'Certificate file (required)' : 'Supporting file'}</label>
    <input id="evidence-file" name="file" type="file" accept={attachmentTypes} onChange={select}
      aria-required={item.kind === 'certificate' && !item.localFile}
      aria-invalid={!!error} aria-describedby="attachment-policy attachment-error" />
    <small id="attachment-policy">PDF, JPEG, PNG or WebP · Provisional maximum {maxAttachmentMiB} MiB. Local preview only. Choose trusted files. Format checks cannot guarantee safety.</small>
    <span id="attachment-error" className="ss-error" role="alert">{error}</span>
    {checking && <span role="status">Checking file…</span>}
    {item.localFile && (error || checking) && <small>The previous file is still attached.</small>}
    {item.localFile && <AttachmentPreview key={item.attachmentKey} file={item.localFile} />}
    {(item.localFile || error || checking) && <Button variant="secondary" onClick={clear}>
      {checking || error ? 'Clear selection' : 'Remove file'}
    </Button>}
  </div>
}

export default function EvidenceForm({ skill, original, onSave, onCancel, onDirty }) {
  const [item, setItem] = useState(() => original || { id: crypto.randomUUID(), kind: 'certificate', audience: 'private' })
  const [check, setCheck] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [reviewed, setReviewed] = useState(false)
  const review = original && needsReview(original, skill)
  const { kind } = item
  const category = categories[kind]
  const errors = evidenceErrors(item)
  if (review && !reviewed) errors.review = 'Confirm the relevance of this item to the renamed skill.'
  const link = resourceLink(item.url, kind)

  function update(patch) {
    onDirty()
    setItem(previous => ({ ...previous, ...patch }))
  }
  function field(name) {
    return {
      name, value: item[name] || '', error: attempted && errors[name],
      onChange: event => update({ [name]: event.target.value }),
    }
  }
  function changeCategory(event) {
    const next = event.target.value
    const hasDetails = Object.entries(item).some(([key, value]) =>
      !['id', 'kind', 'audience'].includes(key) && value)
    if ((hasDetails || check.pending) && !window.confirm('Changing category clears the details and file. Continue?')) return
    setItem({ id: item.id, kind: next, audience: item.audience })
    setCheck({})
    setAttempted(false)
  }
  function submit(event) {
    event.preventDefault()
    if (check.pending) return
    setAttempted(true)
    const first = Array.from(event.currentTarget.elements).find(control =>
      errors[control.name] || (control.name === 'file' && check.error))
    if (first) {
      requestAnimationFrame(() => first.focus())
      return
    }
    onSave(draftEvidence(item, skill))
  }

  return <form className="evidence-form" onSubmit={submit} noValidate>
    <p>Teaching skill · <strong>{skill.name}</strong></p>
    <label className="ss-field">Evidence category
      <select className="form-select" name="kind" value={kind} disabled={!!original} onChange={changeCategory}>
        {Object.entries(evidenceTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </label>
    {!original && <small>Changing category clears the details in this form.</small>}
    {kind === 'repository' && <small>We do not check access, ownership, authorship or contributions on GitHub.</small>}
    {kind === 'portfolio' && <small>Supplementary only. This does not meet the evidence requirement on its own.</small>}
    {kind === 'project' && <small>Add a project URL, a supporting file or both.</small>}
    <Input label={category.title} required {...field('title')} />
    {kind === 'certificate' && <>
      <Input label="Issuing organization" required {...field('issuer')} />
      <Input label="Issue date (optional)" type="date" {...field('issueDate')} />
      <Input label="Credential identifier (optional)" {...field('credentialId')} />
    </>}
    <Input label={category.link} type="url" placeholder="https://" required={kind === 'repository' || kind === 'portfolio'} {...field('url')} />
    {link && <a href={link} target="_blank" rel="noopener noreferrer nofollow">Preview {new URL(link).hostname} (new tab)</a>}
    <label className="ss-field">
      {kind === 'repository' ? 'Your contribution or relevant work' : kind === 'project' ? 'Project description' : 'Description (optional)'}
      <textarea className="form-control" rows={3} name="description" value={item.description || ''}
        onChange={event => update({ description: event.target.value })}
        required={kind === 'repository' || kind === 'project'} aria-invalid={attempted && !!errors.description}
        aria-describedby="description-error" />
      <span className="ss-error" id="description-error">{attempted && errors.description}</span>
    </label>
    {kind === 'project' && <>
      <Input label="Technologies used (optional)" {...field('technologies')} />
      <Input label="Individual contribution (optional)" {...field('contribution')} />
    </>}
    {(kind === 'certificate' || kind === 'project') &&
      <FileField key={kind} item={item} update={update} checking={check.pending} setCheck={setCheck}
        error={check.error || (attempted && errors.file)} />}
    <p id="privacy-warning" className="evidence-warning">Private by default. Public evidence may reveal personal details in descriptions, links and documents. Redact private details before sharing. This is a preference only. No documents are uploaded or published here.</p>
    <label className="ss-field">Evidence visibility
      <select className="form-select" name="audience" value={item.audience} aria-describedby="privacy-warning"
        onChange={event => update({ audience: event.target.value })}>
        <option value="private">Private</option>
        <option value="public">Public profile</option>
      </select>
    </label>
    {review && <label>
      <input type="checkbox" name="review" checked={reviewed} onChange={event => { onDirty(); setReviewed(event.target.checked) }}
        aria-invalid={attempted && !reviewed} aria-describedby="review-error" /> I have reassessed this evidence and it is relevant to {skill.name}.
      <span id="review-error" className="ss-error d-block">{attempted && errors.review}</span>
    </label>}
    <div className="actions">
      <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      <Button type="submit" disabled={check.pending}>Save evidence to draft</Button>
    </div>
  </form>
}
