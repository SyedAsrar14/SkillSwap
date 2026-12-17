import { useEffect, useRef, useState } from 'react'
import { Button, Card, Input, Modal } from '../../components/Foundation.jsx'
import { SkillStatus } from './EvidenceDetails.jsx'

export function SkillEditor({ teaching = false, skills, onChange, errors }) {
  const [removing, setRemoving] = useState(null)
  const confirmed = useRef(null)
  const focusNext = useRef(null)
  const group = teaching ? 'teaching' : 'learning'
  const label = teaching ? 'teaching skill' : 'learning skill'

  useEffect(() => {
    if (!focusNext.current) return
    document.getElementsByName(focusNext.current)[0]?.focus()
    focusNext.current = null
  }, [skills])

  function add() {
    const id = crypto.randomUUID()
    focusNext.current = id
    const details = teaching ? { proficiency: '', description: '', evidence: [] } : { goal: '' }
    onChange([...skills, { id, name: '', ...details }])
  }

  function remove(index) {
    focusNext.current = skills[index + 1]?.id || skills[index - 1]?.id || 'add-' + group
    onChange(skills.filter((_, i) => i !== index))
  }

  function update(id, key, value) {
    onChange(skills.map(skill => skill.id === id ? { ...skill, [key]: value } : skill))
  }

  return <Card>
    <h2 id={group} tabIndex={-1}>{teaching ? 'Teaching skills' : 'Learning interests'}</h2>
    <p>{teaching ? 'Save named skills as drafts. Each requires qualifying evidence before you can teach.' :
      'Add what you want to learn. No evidence is required.'}</p>
    {!skills.length && <p>No {label}s yet.</p>}
    {skills.map((skill, index) => <fieldset key={skill.id} className="profile-entry">
      <legend>{teaching ? 'Teaching' : 'Learning'} skill {index + 1}</legend>
      <div className="profile-fields">
        <Input label="Skill name" name={skill.id} value={skill.name} required error={errors[skill.id]}
          onChange={event => update(skill.id, 'name', event.target.value)} />
        {teaching && <label className="ss-field">Self-reported proficiency
          <select className="form-select" value={skill.proficiency} onChange={event => update(skill.id, 'proficiency', event.target.value)}>
            <option value="">Not set</option>
            {['Beginner', 'Intermediate', 'Expert'].map(level => <option key={level}>{level}</option>)}
          </select>
        </label>}
        <Input label={teaching ? 'Description (optional)' : 'Learning goal (optional)'}
          value={teaching ? skill.description : skill.goal}
          onChange={event => update(skill.id, teaching ? 'description' : 'goal', event.target.value)} />
      </div>
      {teaching && <>
        <SkillStatus skill={skill} />
        <a href={'#evidence-' + skill.id}>Manage evidence</a>
      </>}
      <Button variant="ghost" aria-label={'Remove ' + label + ' ' + (index + 1)} onClick={() => skill.evidence?.length ? setRemoving(skill) : remove(index)}>Remove skill</Button>
    </fieldset>)}
    <Button className="align-self-start" name={'add-' + group} variant="outline" onClick={add}>Add {label}</Button>
    <Modal title="Remove teaching skill?" open={!!removing} onClose={() => setRemoving(null)} onDismissed={() => {
      if (confirmed.current) {
        remove(skills.findIndex(skill => skill.id === confirmed.current))
        confirmed.current = null
      }
    }}>
      {removing && <>
        <p>Removing {removing.name} will also remove all {removing.evidence.length} associated evidence items from this draft. Cancel the profile edit to keep the saved version.</p>
        <div className="actions">
          <Button variant="secondary" onClick={() => setRemoving(null)}>Keep skill</Button>
          <Button onClick={() => {
            confirmed.current = removing.id
            setRemoving(null)
          }}>Remove skill and evidence</Button>
        </div>
      </>}
    </Modal>
  </Card>
}
