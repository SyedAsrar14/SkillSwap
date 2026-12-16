import { lazy, Suspense, useEffect } from 'react'
import { createBrowserRouter, Outlet, useLocation, useMatches } from 'react-router'
import PublicLayout from '../layouts/PublicLayout.jsx'
import AppLayout from '../layouts/AppLayout.jsx'
import ClassroomLayout from '../layouts/ClassroomLayout.jsx'
import Placeholder from '../pages/Placeholder.jsx'
import { pages } from './pages.js'

const DesignPreview = import.meta.env.DEV && lazy(() => import('../pages/DesignPreview.jsx'))

function RouteFrame() {
  const { pathname } = useLocation()
  const { handle } = useMatches().at(-1)
  useEffect(() => {
    document.title = handle.title === 'SkillSwap' ? handle.title : handle.title + ' · SkillSwap'
    window.scrollTo(0, 0)
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname, handle])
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
    { element: <PublicLayout footer />, children: [placeholder('home'), placeholder('missing')] },
    { element: <PublicLayout minimal />, children: ['login', 'register'].map(placeholder) },
    {
      element: <AppLayout />,
      children: [
        'dashboard', 'discover', 'student', 'profile', 'edit', 'connections',
        'messages', 'thread', 'sessions', 'booking', 'session', 'feedback',
        'credits', 'notifications', 'settings',
      ].map(placeholder),
    },
    { element: <ClassroomLayout />, children: [placeholder('room')] },
    ...(import.meta.env.DEV ? [{
      path: '/design-preview',
      handle: { title: 'Design preview' },
      element: <Suspense fallback={<p role="status">Loading design preview…</p>}><DesignPreview /></Suspense>,
    }] : []),
  ],
}])
