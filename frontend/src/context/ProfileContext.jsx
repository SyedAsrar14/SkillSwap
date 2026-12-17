import { createContext, useContext, useEffect, useState } from 'react'

export const ProfileContext = createContext(null)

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
