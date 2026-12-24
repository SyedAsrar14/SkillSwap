import { publicTeaching } from '../features/profile/evidenceModel.js'
import { Link, useParams } from 'react-router'
import { Card } from '../components/Foundation.jsx'
import { publicStudents } from '../mocks/profiles.js'
import ProfileView from '../features/profile/ProfileView.jsx'

export default function StudentProfilePage() {
  const { studentId } = useParams()
  const student = publicStudents.find(item => item.id === studentId)
  if (!student) return <Card className="route-card">
    <h1>Student not found</h1>
    <p>No public sample matches this student ID.</p>
    <Link to="/discover">Back to Discover</Link>
  </Card>
  // Connection, messaging and booking actions belong here once their permissions are agreed.
  return <ProfileView profile={{ ...student, teaching: publicTeaching(student) }} />
}
