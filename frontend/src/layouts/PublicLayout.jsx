import { useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Brand } from '../components/Navigation.jsx'
import { Button } from '../components/Foundation.jsx'
import '../styles/public.css'

const sections = [
  ['how-it-works', 'How it works'],
  ['features', 'Features'],
  ['skill-credits', 'Skill credits'],
  ['teaching-evidence', 'Teaching evidence'],
]

function PublicNav() {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const { hash } = useLocation()
  return <nav aria-label="Public" className="public-nav" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      trigger.current.focus()
    }
  }}>
    <Button variant="secondary" className="public-toggle" ref={trigger}
      aria-expanded={open} aria-controls="public-links" onClick={() => setOpen(!open)}>
      {open ? 'Close' : 'Menu'}
    </Button>
    <div id="public-links" className={open ? 'expanded' : ''}>
      {sections.map(([id, label]) => <Link key={id} to={'/#' + id}
        aria-current={hash === '#' + id ? 'location' : undefined}
        onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="btn ss-btn btn-ghost" to="/login">Log in</Link>
      <Link className="btn ss-btn btn-primary" to="/register">Get started</Link>
    </div>
  </nav>
}

export default function PublicLayout({ minimal = false, footer = false }) {
  return <div className={minimal ? 'public-shell minimal' : 'public-shell'}>
    <a href="#main-content" className="visually-hidden-focusable skip">Skip to content</a>
    <header>
      <Brand />
      {!minimal && <PublicNav />}
    </header>
    <main id="main-content" tabIndex={-1}><Outlet /></main>
    {footer && <footer>
      <Brand />
      <nav aria-label="Footer">
        <Link to="/login">Log in</Link>
        <Link to="/register">Get started</Link>
      </nav>
    </footer>}
  </div>
}
