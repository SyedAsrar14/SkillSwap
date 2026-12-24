import { Link } from 'react-router'
import { Avatar, Card, Chip, Icon, Progress } from '../../components/Foundation.jsx'
import { academicFields, completionFields, evidenceFor, professionalLinks, safeLink } from './profileModel.js'
import { EvidenceDetails, SkillStatus } from './EvidenceDetails.jsx'

function EditLink({ section, children }) {
  return <Link className="profile-link" to={'/me/edit#' + section}>{children}</Link>
}

export function Completion({ profile }) {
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
      <h2>{teaching ? (own ? 'My teaching skills' : 'Potential teaching offers') : (own ? 'Skills I want to learn' : 'Learning interests')}</h2>
      {own && <EditLink section={teaching ? 'teaching' : 'learning'}>{teaching ? 'Manage teaching' : 'Edit interests'}</EditLink>}
    </div>
    {teaching && <p>Proficiency is self-reported. Evidence is not independently verified. Teaching requires backend authorization.</p>}
    {!skills.length && <p>{teaching ? 'No teaching skills listed.' : 'No learning interests listed.'}</p>}
    {skills.map(skill => {
      return <article key={skill.id} className="profile-entry">
        <h3>{skill.name}</h3>
        {teaching && <div className="actions">
          <Chip>{skill.proficiency || 'Proficiency not set'}</Chip>
          {own && <SkillStatus skill={skill} />}
        </div>}
        {(skill.description || skill.goal) && <p>{skill.description || skill.goal}</p>}
      </article>
    })}
  </Card>
}

function EvidenceSummary({ profile, own }) {
  const groups = profile.teaching.map(skill => ({ skill, items: evidenceFor(skill, !own) }))
  return <Card>
    <div className="ss-row">
      <h2>Achievements and evidence</h2>
      {own && <EditLink section="evidence">Manage evidence</EditLink>}
    </div>
    {!groups.some(group => group.items.length) && <p>{own ? 'No evidence saved. Add certificates, repositories, projects or supplementary portfolios in Edit profile.' : 'No evidence shared.'}</p>}
    {groups.map(({ skill, items }) => (own || items.length > 0) && <section className="profile-entry" key={skill.id}>
      <h3>{skill.name}</h3>
      {items.map(item => <EvidenceDetails key={item.id} skill={skill} item={item} own={own} />)}
      {own && <EditLink section={'evidence-' + skill.id}>Manage evidence for {skill.name}</EditLink>}
    </section>)}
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
        <Avatar name={profile.fullName || 'Student'} src={photoUrl} />
        <div>
          <h2>{profile.fullName || 'Student'}</h2>
          {profile.username && <p>@{profile.username}</p>}
          <p>{academic.map(([key]) => profile[key]).join(' · ') || 'Academic details not added'}</p>
          {profile.location && <p>{profile.location}</p>}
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
