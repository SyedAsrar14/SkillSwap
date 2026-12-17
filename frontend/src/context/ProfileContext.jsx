import { createContext, useContext, useEffect, useState } from 'react'
import { initialProfile, sampleAccount } from '../mocks/profiles.js'

const ProfileContext = createContext(null)

export function useProfile() {
  return useContext(ProfileContext)
}

// The saved File and the editor's draft each have a bounded preview lifetime.
export function usePhotoUrl(file) {
  const [url, setUrl] = useState()
  useEffect(() => {
    if (!file) return
    const preview = URL.createObjectURL(file)
    setUrl(preview)
    return () => URL.revokeObjectURL(preview)
  }, [file])
  return file ? url : undefined
}

export function ProfileProvider({ children }) {
  const [profile, saveProfile] = useState(initialProfile)
  const photoUrl = usePhotoUrl(profile.photo)
  return <ProfileContext.Provider value={{ profile, saveProfile, photoUrl, saved: profile !== initialProfile, account: sampleAccount }}>
    {children}
  </ProfileContext.Provider>
}
