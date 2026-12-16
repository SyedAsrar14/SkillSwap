import { Link, Outlet } from 'react-router'
import { Brand } from '../components/Navigation.jsx'

export default function PublicLayout({ minimal = false, footer = false }) {
  return <div className={minimal ? 'public-shell minimal' : 'public-shell'}>
    <header>
      <Brand />
      {!minimal && <nav aria-label="Public">
        <Link className="btn ss-btn btn-ghost" to="/login">Log in</Link>
        <Link className="btn ss-btn btn-primary" to="/register">Register</Link>
      </nav>}
    </header>
    <main id="main-content" tabIndex={-1}><Outlet /></main>
    {footer && <footer>SkillSwap · Development preview</footer>}
  </div>
}
