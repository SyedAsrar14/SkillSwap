import { Outlet } from 'react-router'
import { Brand } from '../components/Navigation.jsx'

export default function ClassroomLayout() {
  return <div className="classroom-shell">
    <header><Brand /></header>
    <main id="main-content" tabIndex={-1}><Outlet /></main>
  </div>
}
