import { generatePath, Link, useParams } from 'react-router'
import { Badge, Card, Icon } from '../components/Foundation.jsx'
import { ExchangeArt } from './ExchangeArt.jsx'
import { pages } from '../routes/pages.js'

const samples = { studentId: 'sample-student', sessionId: 'sample-session', threadId: 'sample-thread' }

function RelatedLinks({ links }) {
  const params = useParams()
  return <nav className="actions" aria-label="Related pages">
    {links.map((id, i) => {
      const { path, title } = pages[id]
      const sample = Object.keys(samples).some(key => path.includes(':' + key) && !params[key])
      const label = id === 'home' ? 'Back to home' : sample ? 'Sample ' + title.toLowerCase() : title
      return <Link key={id} className={'btn ss-btn ' + (i ? 'btn-secondary' : 'btn-primary')}
        to={generatePath(path, { ...samples, ...params })}>
        {label}{!i && <Icon name="arrow" size={18} />}
      </Link>
    })}
  </nav>
}

export default function Placeholder({ page }) {
  if (page === pages.home) {
    return <section className="ss-aurora hero">
      <div>
        <span className="eyebrow"><Icon name="layers" size={16} />Development preview</span>
        <h1><span className="visually-hidden">SkillSwap </span>Learn. Teach.<br/><span>Connect. Grow.</span></h1>
        <p>{page.purpose}</p>
        <RelatedLinks links={page.links} />
      </div>
      <ExchangeArt />
    </section>
  }

  return <Card className="route-card">
    <Badge>{page === pages.missing ? '404 · Development preview' : 'In development'}</Badge>
    <h1>{page.title}</h1>
    <p>{page.purpose}</p>
    <RelatedLinks links={page.links} />
  </Card>
}
