import { lazy, Suspense, useEffect } from 'react'
import { createBrowserRouter, Outlet, useLocation, useMatches } from 'react-router'
import PublicLayout from '../layouts/PublicLayout.jsx'
import AppLayout from '../layouts/AppLayout.jsx'
import ClassroomLayout from '../layouts/ClassroomLayout.jsx'
import Placeholder from '../pages/Placeholder.jsx'
import LandingPage from '../pages/LandingPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import RegisterPage from '../pages/RegisterPage.jsx'
import MyProfilePage from '../pages/MyProfilePage.jsx'
import StudentProfilePage from '../pages/StudentProfilePage.jsx'
import EditProfilePage from '../pages/EditProfilePage.jsx'
import { pages } from './pages.js'

const DesignPreview = import.meta.env.DEV && lazy(() => import('../pages/DesignPreview.jsx'))

function RouteFrame() {
  const { pathname, hash, key } = useLocation()
  const { handle } = useMatches().at(-1)
  useEffect(() => {
    document.title = handle.title === 'SkillSwap' ? handle.title : handle.title + ' · SkillSwap'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname, hash, key, handle])
  return <Outlet />
}

function placeholder(id) {
  const page = pages[id]
  return { id, path: page.path, handle: page, element: <Placeholder page={page} /> }
}

// The layouts organize the UI only. No sign-in or authorization is enforced.
export const router = createBrowserRouter([{
  element: <RouteFrame />,
  children: [
    { element: <PublicLayout footer />, children: [
      { path: pages.home.path, handle: pages.home, element: <LandingPage /> },
      placeholder('missing'),
    ] },
    { element: <PublicLayout minimal />, children: [
      { path: pages.login.path, handle: pages.login, element: <LoginPage /> },
      { path: pages.register.path, handle: pages.register, element: <RegisterPage /> },
    ] },
    {
      element: <AppLayout />,
      children: [
        'dashboard', 'discover', 'connections',
        'messages', 'thread', 'sessions', 'booking', 'session', 'feedback',
        'credits', 'notifications', 'settings',
      ].map(placeholder).concat([
        { id: 'profile', path: pages.profile.path, handle: pages.profile, element: <MyProfilePage /> },
        { id: 'edit', path: pages.edit.path, handle: pages.edit, element: <EditProfilePage /> },
        { id: 'student', path: pages.student.path, handle: pages.student, element: <StudentProfilePage /> },
      ]),
    },
    { element: <ClassroomLayout />, children: [placeholder('room')] },
    ...(import.meta.env.DEV ? [{
      path: '/design-preview',
      handle: { title: 'Design preview' },
      element: <Suspense fallback={<p role="status">Loading design preview…</p>}><DesignPreview /></Suspense>,
    }] : []),
  ],
}])
