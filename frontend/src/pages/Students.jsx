import { Link, useLocation, useNavigate } from 'react-router'
import { Avatar, Button, Card, EmptyState, SearchInput, Skeleton } from '../components/Foundation.jsx'
import { useProfile } from '../context/ProfileContext.jsx'
import { Completion } from '../features/profile/ProfileView.jsx'
import { teachingLabel, meetsRequirements } from '../features/profile/evidenceModel.js'
import { skillKey } from '../features/profile/profileModel.js'
import { catalogue, discover } from '../features/discovery.js'
import { publicStudents } from '../mocks/profiles.js'
import '../styles/students.css'

function StudentCard({ student }) {
  return <Card className="student-card">
    <div className="profile-identity">
      <Avatar name={student.fullName} />
      <div><h3>{student.fullName}</h3>{student.academic && <small>{student.academic}</small>}</div>
    </div>
    {student.bio && <p>{student.bio}</p>}
    <div>
      <p><strong>Potential teaching offers</strong> · {student.teaching.join(', ') || 'None listed'}</p>
      <p><strong>Wants to learn</strong> · {student.learning.join(', ') || 'None listed'}</p>
      <small>Public evidence items · {student.shared}</small>
    </div>
    <div className="match-note">{student.explanation}</div>
    <Link className="profile-link" to={'/students/' + student.id}
      aria-label={'View profile of ' + student.fullName}>View profile →</Link>
  </Card>
}

function Results({ students, available, loading, error, empty }) {
  const { profile } = useProfile()
  if (loading) return <div role="status">Loading students…<Skeleton /></div>
  if (error) return <p role="alert">Students could not be loaded. Try again later.</p>
  if (!available) return <EmptyState title="Student directory unavailable">
    Student profiles will appear when the directory is connected.
  </EmptyState>
  return <>
    <small>{import.meta.env.DEV && 'Fictional development profiles · '}Potential matches require qualifying public evidence for each teaching direction. Evidence is not verified. Teaching authorization is pending.</small>
    {!profile.teaching.length && !profile.learning.length &&
      <Link to="/me/edit#learning">Add skill interests to see matches</Link>}
    {students.length ? <div className="student-grid">
      {students.map(student => <StudentCard key={student.id} student={student} />)}
    </div> : empty}
  </>
}

export function Dashboard() {
  const { profile, photoUrl } = useProfile()
  const name = profile.fullName || 'Student'
  const records = catalogue(profile, publicStudents)
  const recommendations = discover(records, { sort: 'both' })
    .filter(student => student.type !== 'none').slice(0, 3)
  return <div className="profile-page students">
    <Card className="profile-summary" spotlight>
      <div className="profile-stack">
        <div className="profile-identity">
          <Avatar name={name} src={photoUrl} />
          <div><strong>Dashboard</strong><h1>Welcome, {name}</h1></div>
        </div>
        <Link className="btn ss-btn btn-primary" to="/discover">Discover students</Link>
        <div className="d-flex flex-wrap gap-3">
          <Link to="/me/edit#personal">Edit profile</Link>
          <Link to="/me/edit#academic">Update academics</Link>
          <Link to="/me/edit#teaching">Manage teaching skills</Link>
          <Link to="/me/edit#evidence">Manage evidence</Link>
        </div>
      </div>
      <Completion profile={profile} />
    </Card>
    <Card>
      <h2>Teaching evidence</h2>
      {profile.teaching.length ? profile.teaching.map(skill =>
        <div key={skill.id}>
          <p><strong>{skill.name}</strong> · {teachingLabel(skill)}</p>
          {!meetsRequirements(skill) && <Link to={'/me/edit#evidence-' + skill.id}>Complete evidence for {skill.name}</Link>}
        </div>
      ) : <p>Add a teaching skill to start your evidence checklist.</p>}
    </Card>
    <h2>Recommended students</h2>
    <Results students={recommendations} available={records.length} empty={<EmptyState title="No potential matches yet">
      <Link to="/discover">Browse all students</Link>
    </EmptyState>} />
    <div className="student-grid">
      {[['Skill credits', '/credits'], ['Upcoming sessions', '/sessions'], ['Connections', '/connections'], ['Recent activity']].map(([title, path]) =>
        <Card key={title}><h2>{title}</h2><p>Unavailable in this preview.</p>
          {path && <Link to={path}>Open {title.toLowerCase()}</Link>}
        </Card>)}
    </div>
  </div>
}

function options(records, field) {
  return Object.fromEntries(records.flatMap(student => student[field]).sort().map(name => [skillKey(name), name]))
}

export function Discovery() {
  const { profile } = useProfile()
  const location = useLocation()
  const navigate = useNavigate()
  const filters = location.state?.filters ?? {}
  const records = catalogue(profile, publicStudents)
  const results = discover(records, filters)
  function update(next) {
    navigate('/discover', { replace: true, state: { filters: next } })
  }
  function select(label, field, choices, fallback = 'All') {
    return <label className="ss-field">{label}
      <select className="form-select" value={filters[field] ?? ''}
        onChange={event => update({ ...filters, [field]: event.target.value })}>
        <option value="">{fallback}</option>
        {Object.entries(choices).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
    </label>
  }
  return <div className="profile-page students">
    <header><h1>Discover students</h1><p>Explore teaching and learning interests. You can browse without a reciprocal match.</p></header>
    {!!records.length && <>
      <Card className="profile-stack">
        <SearchInput label="Search by student or skill" value={filters.query ?? ''}
          onChange={event => update({ ...filters, query: event.target.value })} />
        <div className="student-grid filters">
          {select('Potential teaching offers', 'teaching', options(records, 'teaching'))}
          {select('Wants to learn', 'learning', options(records, 'learning'))}
          {select('Match direction', 'type', { both: 'Complementary', learn: 'You learn only', teach: 'You teach only', none: 'No potential match' })}
          {select('Sort by', 'sort', { desc: 'Name Z–A', both: 'Complementary first' }, 'Name A–Z')}
        </div>
        <div className="ss-row">
          <h2 aria-live="polite">{results.length} {results.length === 1 ? 'student' : 'students'}</h2>
          <Button variant="secondary" onClick={() => update({})}>Clear filters</Button>
        </div>
      </Card>
    </>}
    <Results students={results} available={records.length} empty={<EmptyState title="No students found">Clear filters or try a different skill.</EmptyState>} />
  </div>
}
