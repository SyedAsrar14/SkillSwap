import { Link } from 'react-router'
import { Avatar, Badge, Card, Chip, Icon, Progress } from '../../components/Foundation.jsx'
import { academicFields, completionFields, evidenceFor, evidenceLabel, evidenceTypes, professionalLinks, safeLink } from './profileModel.js'

function EditLink({ section, children }) {
  return <Link className="profile-link" to={'/me/edit#' + section}>{children}</Link>
}

function Completion({ profile }) {
  const fields = Object.entries(completionFields)
  const missing = fields.filter(([key]) => !profile[key])
  const done = fields.length - missing.length
  return <div className="completion">
    <strong>Profile completion · {done} of {fields.length}</strong>
    <Progress label="Profile completion" value={100 * done / fields.length} />
    <small>Provisional checklist · {fields.map(([, label]) => label).join(', ')}</small>
    {missing.length > 0 && <small>Still to add · {missing.map(([, label]) => label).join(', ')}</small>}
    <small>Teaching also requires qualifying evidence for each skill. Eligibility is unavailable in this preview.</small>
  </div>
}

function SkillList({ profile, own, teaching }) {
  const skills = teaching ? profile.teaching : profile.learning
  return <Card>
    <div className="ss-row">
      <h2>{teaching ? (own ? 'Skills I can teach' : 'Teaching skills') : (own ? 'Skills I want to learn' : 'Learning interests')}</h2>
      {own && <EditLink section={teaching ? 'teaching' : 'learning'}>{teaching ? 'Manage teaching' : 'Edit interests'}</EditLink>}
    </div>
    {teaching && <p>Proficiency is self-reported. Evidence does not imply independent verification.</p>}
    {!skills.length && <p>{teaching ? 'No teaching skills listed.' : 'No learning interests listed.'}</p>}
    {skills.map(skill => {
      const items = teaching ? evidenceFor(skill, !own) : []
      return <article key={skill.id} className="profile-entry">
        <h3>{skill.name}</h3>
        {teaching && <div className="actions">
          <Chip>{skill.proficiency || 'Proficiency not set'}</Chip>
          <Badge tone={items.length ? 'info' : 'warning'}>{evidenceLabel(items)}</Badge>
          {own && <Badge tone="warning">Draft · Not eligible to teach</Badge>}
        </div>}
        {(skill.description || skill.goal) && <p>{skill.description || skill.goal}</p>}
        {items.length > 0 && <small>Shared evidence · {items.map(item => item.title).join(', ')}</small>}
      </article>
    })}
  </Card>
}

function EvidenceSummary({ profile, own }) {
  const entries = profile.teaching.flatMap(skill => evidenceFor(skill, !own).map(item => ({ ...item, skill: skill.name })))
  return <Card>
    <div className="ss-row">
      <h2>Achievements and evidence</h2>
      {own && <EditLink section="evidence">Review requirements</EditLink>}
    </div>
    {!entries.length && <p>{own ? 'No evidence submitted. Evidence management is coming in Phase 8.' : 'No evidence shared.'}</p>}
    {Object.entries(evidenceTypes).map(([kind, label]) => {
      const items = entries.filter(item => item.kind === kind)
      if (!own && !items.length) return null
      return <div key={kind}>
        <strong>{label}</strong>
        {items.length ? items.map(item => <p key={item.id}>{item.skill} · {item.title}</p>) : <p>None added</p>}
      </div>
    })}
  </Card>
}

export default function ProfileView({ profile, own = false, photoUrl }) {
  const academic = Object.entries(academicFields).filter(([key]) => profile[key])
  const links = Object.entries(professionalLinks).filter(([key]) => safeLink(profile[key], key))
  return <div className="profile-page">
    <div className="ss-row">
      <h1>{own ? 'My Profile' : 'Student profile'}</h1>
      {own ? <Link className="btn ss-btn btn-primary" to="/me/edit">Edit profile <Icon name="arrow" size={18}/></Link>
        : <Link to="/discover">Back to Discover</Link>}
    </div>
    <p className="profile-note">{own
      ? 'Development profile · Changes stay in this tab until refresh. Nothing is saved to a database.'
      : 'Fictional student · Sample public profile for development.'}</p>
    <Card className="profile-summary">
      <div className="profile-identity">
        <Avatar name={profile.fullName} src={photoUrl} />
        <div>
          <h2>{profile.fullName}</h2>
          {profile.username && <p>@{profile.username}</p>}
          <p>{academic.map(([key]) => profile[key]).join(' · ') || 'Academic details not added'}</p>
          {profile.location && <p>{profile.location}</p>}
          {profile.bio && <p className="bio-summary">{profile.bio}</p>}
        </div>
      </div>
      {own && <Completion profile={profile} />}
    </Card>
    <div className="profile-columns">
      <div className="profile-stack">
        <Card>
          <h2>About me</h2>
          <p className="profile-bio">{profile.bio || 'No biography added.'}</p>
          {academic.length > 0 && <dl>{academic.map(([key, label]) =>
            <div key={key}><dt>{label}</dt><dd>{profile[key]}</dd></div>)}</dl>}
          <h3>Professional links</h3>
          {links.length ? <div className="actions">{links.map(([key, label]) =>
            <a key={key} href={safeLink(profile[key], key)} target="_blank" rel="noopener noreferrer">{label} (new tab)</a>)}</div>
            : <p>No links shared.</p>}
        </Card>
        <SkillList profile={profile} own={own} />
        {own && <Card>
          <h2>Availability</h2>
          <p>Learning · {profile.learningAvailability || 'Not set'}</p>
          <p>Teaching · {profile.teachingAvailability || 'Not set'}</p>
          <p>Time zone · {profile.timeZone || 'Not set'}</p>
          <h3>Profile visibility</h3>
          <p>{profile.visibility} · Preference only. Privacy controls are not connected.</p>
          <EditLink section="preferences">Edit preferences</EditLink>
        </Card>}
      </div>
      <div className="profile-stack">
        <SkillList profile={profile} own={own} teaching />
        <EvidenceSummary profile={profile} own={own} />
      </div>
    </div>
  </div>
}
