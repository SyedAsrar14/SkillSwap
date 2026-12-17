import { useProfile } from '../context/ProfileContext.jsx'
import ProfileView from '../features/profile/ProfileView.jsx'
import '../styles/profile.css'

export default function MyProfilePage() {
  const { profile, photoUrl, saved } = useProfile()
  return <>
    {saved && <p role="status" className="profile-saved">Changes saved in memory for this tab.</p>}
    <ProfileView profile={profile} photoUrl={photoUrl} own />
  </>
}
