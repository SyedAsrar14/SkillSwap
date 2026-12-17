import { useEffect, useRef } from 'react'
import { Avatar, Button } from '../../components/Foundation.jsx'
import { usePhotoUrl } from '../../context/ProfileContext.jsx'
import { checkImage } from './evidenceModel.js'

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
const provisionalMiB = 5

export default function PhotoPicker({ name, file, onChange, validation, setValidation }) {
  const url = usePhotoUrl(file)
  const request = useRef(0)
  useEffect(() => () => { request.current++ }, [])

  async function select(event) {
    const image = event.target.files[0]
    event.target.value = ''
    if (!image) return
    const current = ++request.current
    if (!allowedTypes.includes(image.type) || image.size > provisionalMiB * 1024 * 1024) {
      setValidation({ error: 'Choose a JPEG, PNG or WebP within the size limit.' })
      return
    }
    setValidation({ pending: true })
    try {
      const error = await checkImage(image)
      if (current !== request.current) return
      if (error) return setValidation({ error })
      onChange(image)
      setValidation({})
    } catch {
      if (current === request.current) setValidation({ error: 'Cannot read this image. Choose another file.' })
    }
  }

  return <div className="profile-photo">
    <Avatar name={name.trim() || 'Student'} src={url} />
    <div className="ss-field">
      <label htmlFor="photo">Profile photo</label>
      <input type="file" id="photo" name="photo" accept={allowedTypes.join(',')} onChange={select}
        aria-invalid={!!validation.error} aria-describedby="photo-info photo-error" />
      <small id="photo-info">JPEG, PNG or WebP · Provisional limit {provisionalMiB} MiB. Local preview only.</small>
      <span id="photo-error" role="alert" className="ss-error">{validation.error}</span>
      {validation.pending && <span role="status">Checking image…</span>}
      {(file || validation.error) && <Button variant="secondary" disabled={validation.pending}
        onClick={() => {
          if (!validation.error) onChange(null)
          setValidation({})
          document.getElementById('photo').focus()
        }}>{validation.error ? 'Discard invalid selection' : 'Remove photo'}</Button>}
    </div>
  </div>
}
