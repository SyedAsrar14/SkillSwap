import { useEffect, useRef } from 'react'
import { Badge, Button, Card, Input } from '../../components/Foundation.jsx'
import { evidenceFor, evidenceLabel, evidenceTypes } from './profileModel.js'

export function SkillEditor({ teaching = false, skills, onChange, errors }) {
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
      {teaching && <div className="actions">
        <Badge tone="warning">{evidenceLabel(evidenceFor(skill, false))} · Not eligible</Badge>
        <a href={'#evidence-' + skill.id}>Evidence requirements</a>
      </div>}
      <Button variant="ghost" aria-label={'Remove ' + label + ' ' + (index + 1)} onClick={() => remove(index)}>Remove skill</Button>
    </fieldset>)}
    <Button className="align-self-start" name={'add-' + group} variant="outline" onClick={add}>Add {label}</Button>
  </Card>
}

export function EvidenceGuide({ skills }) {
  return <Card>
    <h2 id="evidence" tabIndex={-1}>Teaching evidence</h2>
    <p>Each skill needs a qualifying certificate, GitHub repository or completed project. A portfolio is optional and cannot qualify a skill on its own.</p>
    <p>Evidence submission is planned for Phase 8. No file is uploaded or independently verified here.</p>
    {!skills.length && <a href="#teaching">Add a teaching skill first</a>}
    {skills.map((skill, index) => {
      const items = evidenceFor(skill, false)
      return <section key={skill.id} className="profile-entry">
        <h3 tabIndex={-1} id={'evidence-' + skill.id}>{skill.name.trim() || 'Teaching skill ' + (index + 1)}</h3>
        <p>{evidenceLabel(items)} · Teaching unavailable</p>
        {Object.entries(evidenceTypes).map(([kind, label]) =>
          <small key={kind}>{label} · {items.filter(item => item.kind === kind).map(item => item.title).join(', ') || 'None added'}</small>)}
      </section>
    })}
  </Card>
}
