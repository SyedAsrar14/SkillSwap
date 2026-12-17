import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useMatches } from 'react-router'
import { Avatar, Button, Icon } from './Foundation.jsx'
import { navigation, pages } from '../routes/pages.js'
import { useProfile } from '../context/ProfileContext.jsx'

const symbols = {
  dashboard: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  discover: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5Z',
  connections: 'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM1 21v-2a7 5 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m1 3q6 0 6 6',
  messages: 'M21 11a9 8 0 0 1-12 8l-6 2 1-6A9 8 0 1 1 21 11ZM8 10h8m-8 4h5',
  sessions: 'M3 5h18v16H3z M3 10h18M8 3v4m8-4v4',
  credits: 'M21 7c0 5-18 5-18 0s18-5 18 0v10c0 5-18 5-18 0V7m0 5c0 5 18 5 18 0',
  notifications: 'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4ZM10 20q2 3 4 0M12 2v1',
  profile: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 6 0 0 1 16 0',
  settings: 'M3 6h5m4 0h9M3 18h10m4 0h4M12 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  menu: 'M3 5h18M3 12h18M3 19h18',
  down: 'M6 9l6 6 6-6',
}

function NavIcon({ name }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={symbols[name]} />
  </svg>
}

export function Brand({ onClick }) {
  return <Link to="/" className="shell-brand" onClick={onClick}>
    <img src="/skillswap.svg" alt="" width="36" height="36" />SkillSwap
  </Link>
}

const compactLabels = {
  dashboard: 'Home', connections: 'Connect', messages: 'Chat', profile: 'Profile',
}

function NavigationLinks({ items, onSelect, compact = false }) {
  const { id, handle } = useMatches().at(-1)
  return items.map(key => (
    <Link key={key} to={pages[key].path} onClick={onSelect}
      aria-current={key === id ? 'page' : key === handle.parent ? 'location' : undefined}>
      <NavIcon name={key} />{compact && compactLabels[key] ? compactLabels[key] : pages[key].title}
    </Link>
  ))
}

export function Sidebar({ onSelect }) {
  return <div className="sidebar-content">
    <div className="ss-row">
      <Brand onClick={onSelect} />
      {onSelect && <Button variant="icon" aria-label="Close navigation" onClick={onSelect}><Icon name="close"/></Button>}
    </div>
    <nav aria-label="Workspace"><NavigationLinks items={navigation} onSelect={onSelect}/></nav>
    <small>Development preview<br/>No sign-in required</small>
  </div>
}

export function MobileNav() {
  return <nav className="mobile-tabs" aria-label="Quick access">
    <NavigationLinks compact items={['dashboard', 'discover', 'connections', 'messages', 'profile']} />
  </nav>
}

function AccountMenu() {
  const { profile, photoUrl } = useProfile()
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const trigger = useRef(null)
  useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!menu.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  return <div className="account-menu" ref={menu}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
    onKeyDown={event => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current.focus()
      }
    }}>
    <Button variant="icon" ref={trigger} aria-expanded={open} aria-label="Account navigation"
      aria-controls="account-links" onClick={() => setOpen(!open)}>
      <Avatar name={profile.fullName || 'Student'} src={photoUrl} /><span className="account-name">{profile.fullName || 'Student'}</span><NavIcon name="down" />
    </Button>
    <nav id="account-links" aria-label="Account" hidden={!open}>
      <strong className="d-block text-truncate px-2">{profile.fullName || 'Student'}</strong>
      <NavigationLinks items={['profile','settings']} onSelect={() => setOpen(false)} />
    </nav>
  </div>
}

export function Header({ onMenu }) {
  const { handle } = useMatches().at(-1)
  return <header className="workspace-header">
    <Button variant="icon" className="menu-trigger" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="drawer" onClick={onMenu}>
      <NavIcon name="menu"/>
    </Button>
    <strong>{handle.title}</strong>
    <NavLink to="/discover" aria-label="Search students and skills" className="search-link">
      <Icon name="search" /><span>Search skills</span>
    </NavLink>
    <NavLink to="/notifications" aria-label="Notifications"><NavIcon name="notifications" /></NavLink>
    <AccountMenu />
  </header>
}
