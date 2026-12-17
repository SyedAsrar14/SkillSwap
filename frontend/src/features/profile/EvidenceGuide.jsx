import { useRef, useState } from 'react'
import { Button, Card, Modal } from '../../components/Foundation.jsx'
import { EvidenceDetails } from './EvidenceDetails.jsx'
import EvidenceForm from './EvidenceForm.jsx'

export function EvidenceGuide({ skills, manage }) {
  return <Card>
    <h2 id="evidence" tabIndex={-1}>Teaching evidence</h2>
    <p>Each skill needs a qualifying certificate, GitHub repository or completed project. A portfolio is supplementary.</p>
    <p>Save each item to the draft, then select “Save changes” to keep it on My Profile. Changes and files stay in memory until refresh. No evidence is uploaded or independently verified.</p>
    {!skills.length && <a href="#teaching">Add a teaching skill first</a>}
    {skills.map((skill, index) => <section className="profile-entry" key={skill.id}>
      <h3 tabIndex={-1} id={'evidence-' + skill.id}>{skill.name.trim() || 'Teaching skill ' + (index + 1)}</h3>
      {!skill.name.trim() && <p>Give this skill a name before adding evidence.</p>}
      {!skill.evidence.length && <small>No evidence added for this skill.</small>}
      {skill.evidence.map(item => <EvidenceDetails key={item.id} skill={skill} item={item} own>
        <div className="actions">
          <Button variant="outline" disabled={!skill.name.trim()} onClick={event => manage({ skill, item, trigger: event.currentTarget })}>Edit evidence</Button>
          <Button variant="ghost" onClick={event => manage({ skill, item, remove: true, trigger: event.currentTarget })}>Remove evidence</Button>
        </div>
      </EvidenceDetails>)}
      <Button id={'add-' + skill.id} disabled={!skill.name.trim()} onClick={event => manage({ skill, trigger: event.currentTarget })}>Add evidence</Button>
    </section>)}
  </Card>
}

// Keep the original record isolated until the dialog has closed.
export function EvidenceDialog({ selection, close, apply, onDirty }) {
  const { skill, item, remove, trigger } = selection
  const [open, setOpen] = useState(true)
  const result = useRef(null)
  const title = remove ? 'Remove evidence?' : item ? 'Edit evidence' : 'Add evidence'
  function cancel() {
    if (!selection.dirty || window.confirm('Discard unsaved evidence changes?')) setOpen(false)
  }
  function finish(next) {
    result.current = next
    setOpen(false)
  }
  function dismissed() {
    if (result.current) apply(skill.id, result.current)
    close()
    const fallback = document.getElementById('add-' + skill.id)
    const target = remove && result.current ? fallback : trigger
    target?.focus()
  }
  return <Modal title={title} open={open} onClose={cancel} onDismissed={dismissed}>
    {remove ? <>
      <p>Remove “{item.title}” from {skill.name}? The evidence requirement will be recalculated for this draft.</p>
      <div className="actions">
        <Button variant="secondary" onClick={cancel}>Cancel</Button>
        <Button onClick={() => finish(skill.evidence.filter(entry => entry.id !== item.id))}>Remove evidence</Button>
      </div>
    </> : <EvidenceForm skill={skill} original={item} onDirty={onDirty} onCancel={cancel} onSave={record => finish(item
      ? skill.evidence.map(entry => entry.id === item.id ? record : entry)
      : [...skill.evidence, record])} />}
  </Modal>
}
