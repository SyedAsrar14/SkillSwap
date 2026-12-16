import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Header, MobileNav, Sidebar } from '../components/Navigation.jsx'

export default function AppLayout() {
  const drawer = useRef(null)
  const { key } = useLocation()

  useEffect(() => {
    const desktop = matchMedia('(min-width: 992px)')
    const close = () => drawer.current.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  useEffect(() => {
    drawer.current.close()
  }, [key])

  return <div className="workspace">
    <a className="visually-hidden-focusable skip" href="#main-content">Skip to content</a>
    <aside className="desktop-sidebar"><Sidebar /></aside>
    <dialog id="drawer" aria-label="Workspace navigation" ref={drawer}
      onClick={event => { if (event.target === event.currentTarget) drawer.current.close() }}>
      <Sidebar onSelect={() => drawer.current.close()} />
    </dialog>
    <div className="workspace-body">
      <Header onMenu={() => drawer.current.showModal()} />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
    </div>
    <MobileNav />
  </div>
}
