import { useEffect, useId, useRef, useState } from 'react'

const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  play: 'M7 4v16l13-8Z',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M4 12l5 5L20 6',
  plus: 'M5 12h14M12 5v14',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  hide: 'M3 3l18 18M9 5Q16 3 22 12l-3 4M5 8l-3 4Q8 21 15 18',
  bookmark: 'M6 3h12v18l-6-4-6 4Z',
  layers: 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  file: 'M5 3h10l4 4v14H5ZM9 12h6m-6 4h4',
}

export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
}

export function Button({ variant = 'primary', loading, children, disabled, onClick, className = '', ...props }) {
  const [wave, setWave] = useState(null)
  function activate(event) {
    const el = event.currentTarget
    if (variant !== 'icon' && getComputedStyle(el).getPropertyValue('--ss-motion').trim() !== '0') {
      const box = el.getBoundingClientRect()
      const x = event.detail ? (event.clientX - box.left) * el.offsetWidth / box.width : el.offsetWidth / 2
      const y = event.detail ? (event.clientY - box.top) * el.offsetHeight / box.height : el.offsetHeight / 2
      const radius = Math.hypot(Math.max(x, el.offsetWidth - x), Math.max(y, el.offsetHeight - y))
      setWave({ left: x - el.clientLeft, top: y - el.clientTop, width: radius * 2, key: event.timeStamp })
    }
    onClick?.(event)
  }
  useEffect(() => {
    if (!wave) return
    const timeout = setTimeout(() => setWave(null), 550)
    return () => clearTimeout(timeout)
  }, [wave])
  return <button type="button" {...props} className={`btn ss-btn btn-${variant} ${className}`} disabled={disabled || loading} aria-busy={loading || undefined} onClick={activate}>
    {loading && <span className="spinner-border spinner-border-sm" aria-hidden="true" />}
    {children}
    {wave && <span key={wave.key} aria-hidden="true" className="ss-wave" style={{ left: wave.left, top: wave.top, width: wave.width }} onAnimationEnd={() => setWave(null)} />}
  </button>
}

export function Card({ spotlight = false, className = '', children, ...props }) {
  const frame = useRef()
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  function follow({ currentTarget: el, pointerType, clientX, clientY }) {
    if (pointerType === 'touch' || !matchMedia('(hover:hover) and (pointer:fine)').matches) return
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      if (getComputedStyle(el).getPropertyValue('--ss-motion').trim() === '0') return
      const box = el.getBoundingClientRect()
      el.style.setProperty('--spot-x', clientX - box.left + 'px')
      el.style.setProperty('--spot-y', clientY - box.top + 'px')
    })
  }
  return <div {...props} className={`card ss-card ${spotlight ? 'ss-spot' : ''} ${className}`} onPointerMove={spotlight ? follow : undefined}>{children}</div>
}

export function Chip({ children, selected, onClick }) {
  return onClick ? <button type="button" className="ss-chip" aria-pressed={selected} onClick={onClick}>{children}</button> : <span className="ss-chip">{children}</span>
}

export function Badge({ tone = 'info', children }) {
  return <span className={`ss-badge tone-${tone}`}>{children}</span>
}

export function Avatar({ name, src }) {
  const [failed, setFailed] = useState()
  return <span className="ss-avatar" aria-hidden="true">{src && failed !== src
    ? <img src={src} onError={() => setFailed(src)} alt="" />
    : name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()}</span>
}

export function Input({ label, type = 'text', error, success, hint, ...props }) {
  const id = useId()
  const [show, setShow] = useState(false)
  return <div className="ss-field">
    <label htmlFor={id}>{label}</label>
    <div className="ss-control">
      {type === 'search' && <Icon name="search" />}
      <input {...props} className="form-control" id={id} type={show ? 'text' : type} aria-invalid={!!error}
        aria-describedby={hint || error || success ? id + '-hint' : undefined} />
      {type === 'password' && <Button variant="icon" aria-controls={id} aria-label={(show ? 'Hide ' : 'Show ') + label.toLowerCase()} onClick={() => setShow(!show)}><Icon name={show ? 'hide' : 'eye'} /></Button>}
    </div>
    {(hint || error || success) && <div id={id + '-hint'}>
      {hint && !error && <small className="d-block">{hint}</small>}
      {(error || success) && <small className={error ? 'ss-error' : 'ss-success'}>{error || success}</small>}
    </div>}
  </div>
}

export function SearchInput(props) {
  return <Input {...props} type="search" />
}

export function Progress({ label, value }) {
  return <div role="progressbar" aria-label={label} aria-valuenow={value} className="ss-progress"><span style={{ transform: 'scaleX(' + value / 100 + ')' }} /></div>
}

export function Skeleton() {
  return <div className="ss-skeleton" aria-hidden="true"><i /><i /><i /></div>
}

export function EmptyState({ title, children }) {
  return <div className="ss-empty"><Icon name="search" size={28} /><h3>{title}</h3>{children}</div>
}

export function Checkmark() {
  return <span className="ss-check" aria-hidden="true"><Icon name="check" /></span>
}

export function Toast({ message, onClose }) {
  const [last, setLast] = useState('')
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  useEffect(() => {
    if (!message || hovered || focused) return
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [message, hovered, focused, onClose])
  useEffect(() => {
    if (message) setLast(message)
    else {
      const timer = setTimeout(() => {
        setLast('')
        setHovered(false)
        setFocused(false)
      }, 140)
      return () => clearTimeout(timer)
    }
  }, [message])
  return <div role="status" aria-atomic="true">{(message || last) && <div
    className={message ? 'ss-toast ss-enter' : 'ss-toast ss-leave'}
    onPointerEnter={() => setHovered(true)}
    onPointerLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)}
    onBlur={() => setFocused(false)}
  >
    <Checkmark />{message || last}<Button variant="icon" aria-label="Dismiss notification" onClick={onClose}><Icon name="close" /></Button>
  </div>}</div>
}

export function Modal({ title, open, onClose, onDismissed, children }) {
  const id = useId()
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (open) {
      el.showModal()
      return
    }
    if (!el.open) return
    const timer = setTimeout(() => el.close(), parseFloat(getComputedStyle(el).animationDuration) * 1000)
    return () => clearTimeout(timer)
  }, [open])
  return <dialog ref={ref} className={open ? 'ss-dialog' : 'ss-dialog leaving'} aria-labelledby={id} onClose={onDismissed} onCancel={event => { event.preventDefault(); onClose() }}>
    <div className="ss-row"><h2 id={id}>{title}</h2><Button variant="icon" aria-label="Close dialog" onClick={onClose}><Icon name="close" /></Button></div>
    {children}
  </dialog>
}
