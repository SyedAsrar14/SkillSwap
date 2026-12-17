import { useState } from 'react'
import { initialProfile, sampleAccount } from '../mocks/profiles.js'
import { ProfileContext, usePhotoUrl } from './ProfileContext.jsx'

export function ProfileProvider({ children }) {
  const [savedProfile, saveProfile] = useState(null)
  const profile = savedProfile ?? initialProfile
  const photoUrl = usePhotoUrl(profile.photo)
  return <ProfileContext.Provider value={{ profile, saveProfile, photoUrl, saved: !!savedProfile, account: sampleAccount }}>
    {children}
  </ProfileContext.Provider>
}
