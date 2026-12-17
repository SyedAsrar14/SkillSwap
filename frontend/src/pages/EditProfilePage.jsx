import { useEffect, useRef, useState } from 'react'
import { useBlocker, useNavigate } from 'react-router'
import { Button, Card, Input, Modal } from '../components/Foundation.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import PhotoPicker from '../features/profile/PhotoPicker.jsx'
import { SkillEditor } from '../features/profile/SkillEditor.jsx'
import { EvidenceGuide, EvidenceDialog } from '../features/profile/EvidenceGuide.jsx'
import '../styles/evidence.css'
import { academicFields, checkProfile, cleanProfile, professionalLinks } from '../features/profile/profileModel.js'

export default function EditProfilePage() {
  const { profile, saveProfile, account } = useProfile()
  const [draft, setDraft] = useState(profile)
  const [selection, setSelection] = useState(null)
  const [attempted, setAttempted] = useState(false)
  const [photoCheck, setPhotoCheck] = useState({})
  const leaving = useRef(false)
  const navigate = useNavigate()
  const dirty = selection?.dirty || draft.photo !== profile.photo || JSON.stringify(draft) !== JSON.stringify(profile)
  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    dirty && !leaving.current && currentLocation.pathname !== nextLocation.pathname)

  useEffect(() => {
    if (!dirty) return
    function warn(event) {
      if (leaving.current) return
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const errors = checkProfile(draft)
  if (photoCheck.error) errors.photo = photoCheck.error
  const visibleErrors = attempted ? errors : {}

  function change(key, value) {
    setDraft(previous => ({ ...previous, [key]: value }))
  }

  function field(name) {
    return {
      name, value: draft[name], error: visibleErrors[name],
      onChange: event => change(name, event.target.value),
    }
  }

  function finish(save) {
    if (leaving.current) return
    leaving.current = save || !dirty
    if (save) saveProfile(cleanProfile(draft))
    navigate('/me', { replace: true })
  }

  function submit(event) {
    event.preventDefault()
    if (photoCheck.pending) return
    setAttempted(true)
    const first = Array.from(event.currentTarget.elements).find(control => Object.hasOwn(errors, control.name))
    if (first) {
      requestAnimationFrame(() => first.focus())
      return
    }
    finish(true)
  }

  return <>
  <form className="profile-page" noValidate onSubmit={submit}>
    <div className="ss-row">
      <h1>Edit profile</h1>
      <div className="actions">
        <Button variant="ghost" onClick={() => finish(false)}>Cancel</Button>
        <Button className="d-md-none" type="submit" disabled={photoCheck.pending}>Save changes</Button>
      </div>
    </div>
    <p className="profile-note">Development only · Changes are kept in this tab and reset on refresh. A full name is required. Give each added skill a name before saving.</p>
    <nav className="actions" aria-label="Edit sections">
      <a href="#personal">Personal</a><a href="#academic">Academic</a><a href="#links">Links</a>
      <a href="#teaching">Teaching</a><a href="#learning">Learning</a>
      <a href="#evidence">Evidence</a><a href="#preferences">Preferences</a>
    </nav>
    <Card>
      <h2 id="personal" tabIndex={-1}>Personal information</h2>
      <PhotoPicker file={draft.photo} name={draft.fullName} onChange={file => change('photo', file)}
        validation={photoCheck} setValidation={setPhotoCheck} />
      <div className="profile-fields">
        <Input label="Full name (required)" required autoComplete="name" {...field('fullName')} />
        <Input label="Username" {...field('username')} />
        <Input label="Email · Managed by your account" value={account.email} type="email" readOnly />
        <Input label="Location" {...field('location')} />
        <Input label="Time zone" placeholder="e.g. Asia/Kolkata" {...field('timeZone')} />
      </div>
      <label className="ss-field">Biography
        <textarea className="form-control" rows={3} value={draft.bio} onChange={event => change('bio', event.target.value)} />
      </label>
    </Card>
    <Card>
      <h2 id="academic" tabIndex={-1}>Academic information</h2>
      <div className="profile-fields">
        {Object.entries(academicFields).map(([key, label]) => <Input key={key} label={label} {...field(key)} />)}
      </div>
    </Card>
    <Card>
      <h2 id="links" tabIndex={-1}>Professional links</h2>
      <div className="profile-fields">
        {Object.entries(professionalLinks).map(([key, label]) =>
          <Input key={key} type="url" label={label + ' URL (optional)'} placeholder="https://" {...field(key)} />)}
      </div>
    </Card>
    <SkillEditor teaching skills={draft.teaching} errors={visibleErrors} onChange={value => change('teaching', value)} />
    <SkillEditor skills={draft.learning} errors={visibleErrors} onChange={value => change('learning', value)} />
    <EvidenceGuide skills={draft.teaching} manage={setSelection} />
    <Card>
      <h2 id="preferences" tabIndex={-1}>Availability and visibility</h2>
      <p>Describe your preferred times. This does not book any sessions.</p>
      <div className="profile-fields">
        <Input label="Learning availability" {...field('learningAvailability')} />
        <Input label="Teaching availability" {...field('teachingAvailability')} />
      </div>
      <label className="ss-field">Proposed profile visibility
        <select className="form-select" value={draft.visibility} onChange={event => change('visibility', event.target.value)}>
          <option>Not selected</option><option>Students</option><option>Connections</option><option>Only me</option>
        </select>
      </label>
      <small>Preference only. No privacy or access controls are enforced by this preview.</small>
    </Card>
    <div className="profile-actions">
      <small role="status">{attempted && Object.keys(errors).length > 0 ? 'Check the highlighted fields.' : dirty ? 'Unsaved changes' : 'No changes'}</small>
      <div className="actions">
        <Button variant="secondary" onClick={() => finish(false)}>Cancel</Button>
        <Button type="submit" disabled={photoCheck.pending}>Save changes</Button>
      </div>
    </div>
    <Modal title="Discard unsaved changes?" open={blocker.state === 'blocked'} onClose={() => blocker.reset?.()}>
      <p>Leaving will discard your edits and keep your last saved profile.</p>
      <div className="actions">
        <Button variant="secondary" onClick={() => blocker.reset?.()}>Keep editing</Button>
        <Button onClick={() => blocker.proceed?.()}>Discard changes</Button>
      </div>
    </Modal>
  </form>
  {selection && <EvidenceDialog selection={selection} close={() => setSelection(null)}
    onDirty={() => { if (!selection.dirty) setSelection({ ...selection, dirty: true }) }}
    apply={(id, evidence) => change('teaching', draft.teaching.map(skill =>
      skill.id === id ? { ...skill, evidence } : skill))} />}
  </>
}
