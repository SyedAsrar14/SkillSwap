import { useCallback, useEffect, useRef, useState } from 'react'
import { Avatar, Badge, Button, Card, Checkmark, Chip, EmptyState, Icon, Input, Modal, Progress, SearchInput, Skeleton, Toast } from '../components/Foundation.jsx'
import { Counter, Reveal } from '../components/Motion.jsx'
import { Mark, ExchangeArt } from './ExchangeArt.jsx'
import './preview.css'

const colors = ["primary","primary-hover","violet","cyan","background","surface","surface-secondary","text","text-secondary","text-muted","border","success","warning","error","info"]
const peers = [
  ['Mira Ellis', 'Illustration', 'Python', 'Completed project'],
  ['Noah Park', 'Guitar', 'Photography', 'Certificate'],
  ['Asha Bell', 'Web design', 'Spanish', 'GitHub repository'],
]
const sections = ['Overview', 'Components', 'Feedback', 'Motion']
const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

function Foundations() {
  const [hex, setHex] = useState({})
  useEffect(() => {
    const style = getComputedStyle(document.documentElement)
    setHex(Object.fromEntries(colors.map(name => [name, style.getPropertyValue('--ss-' + name).trim()])))
  }, [])
  return <div className="preview-grid basics">
    <Card>
      <h2>Typography</h2>
      <p className="sample-display">Aa <span>123</span></p>
      <h3>Plus Jakarta Sans</h3>
      <p>Headings and display</p>
      <hr />
      <strong>Inter</strong><p>Clear, readable text for everyday learning.</p>
      <strong>Source Code Pro</strong><p className="ss-number">0123456789 · 12:48</p>
    </Card>
    <Card>
      <h2>Color palette</h2>
      <div className="swatches">{colors.map(color => <div key={color}>
        <div style={{ background: 'var(--ss-' + color + ')' }} />
        <strong>{color.replace('-', ' ')}</strong><span className="ss-number">{hex[color]}</span>
      </div>)}</div>
      <div className="gradient-strip">Signature gradient</div>
    </Card>
  </div>
}

function Peer({ data: [name, teach, learn, evidence], notify }) {
  const [saved, setSaved] = useState(false)
  const [expanded, setExpanded] = useState(false)
  return <Card spotlight>
    <div className="ss-row"><Avatar name={name}/><h3>{name}</h3>
      <Button variant="icon" aria-label={'Save ' + name} aria-pressed={saved} onClick={() => {
        setSaved(!saved)
        notify(saved ? 'Removed from this demo' : 'Saved in this demo')
      }}><Icon name="bookmark" /></Button>
    </div>
    <div className="ss-row">Teaches <Chip>{teach}</Chip></div>
    <div className="ss-row">Learning <Chip>{learn}</Chip></div>
    <p>You can learn {teach} from {name.split(' ')[0]} and teach {learn} in return.</p>
    <Badge><Icon name="file" size={16} />Evidence submitted</Badge>
    {expanded && <small>{evidence} for {teach} · Sample only</small>}
    <Button variant="outline" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide evidence' : 'View evidence'}</Button>
  </Card>
}

function Fields() {
  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('alex@')
  const [skill, setSkill] = useState('Photography')
  const focus = useRef()
  const results = peers.flatMap(row => row.slice(1,3)).filter(skill => skill.toLowerCase().includes(search.trim().toLowerCase()))
  return <Card>
    <div className="ss-row"><h2>Form controls</h2><Button variant="ghost" onClick={() => focus.current.focus()}>Focus name</Button></div>
    <div className="preview-grid">
      <Input label="Display name" ref={focus} placeholder="Enter a sample name"/>
      <Input label="Sample password" type="password" autoComplete="off" defaultValue="Example only"/>
      <Input label="Email format" type="email" value={email} onChange={e => setEmail(e.target.value)} error={!/^\S+@\S+\.\S+$/.test(email) && 'Include a domain, for example alex@example.org.'}/>
      <Input label="Skill" value={skill} onChange={e => setSkill(e.target.value)} success={skill.trim() && 'Skill name entered.'}/>
      <Input label="Workspace" value="Design preview" disabled/>
      <div>
        <SearchInput label="Search sample skills" placeholder="Try Guitar" value={search} onChange={e => setSearch(e.target.value)} />
        <small role="status">{search && (results.join(', ') || 'No matching skills')}</small>
      </div>
    </div>
  </Card>
}

export default function DesignPreview() {
  const [system, setSystem] = useState(preference.matches)
  const [manual, setManual] = useState(false)
  const reduced = manual || system
  const [active, setActive] = useState(0)
  const [dialog, setDialog] = useState(false)
  const [notice, notify] = useState('')
  const dismiss = useCallback(() => notify(''), [])
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState(24)
  const [filled, setFilled] = useState(false)
  const [replay, setReplay] = useState(0)
  useEffect(() => {
    const change = () => setSystem(preference.matches)
    function update() {
      const index = sections.findLastIndex(id => document.getElementById(id).getBoundingClientRect().top <= 145)
      setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 ? 3 : Math.max(0, index))
    }
    update()
    preference.addEventListener('change', change)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      preference.removeEventListener('change', change)
      window.removeEventListener('scroll', update)
    }
  }, [])
  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => {
      setLoading(false)
      notify('Sample loaded')
    }, 1600)
    return () => clearTimeout(timer)
  }, [loading])
  function go(id) {
    const target = document.getElementById(id)
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }
  return <div className="playground" data-reduced={reduced}>
    <a className="visually-hidden-focusable" href="#Overview">Skip to content</a>
    <header className="preview-header">
      <div className="preview-wrap">
        <div className="wordmark"><span><Mark /></span>SkillSwap</div>
        <nav aria-label="Playground" style={{ '--index': active }}>{sections.map((name,i) =>
          <a key={name} href={'#' + name} aria-current={i === active ? 'location' : undefined}>{name}</a>
        )}</nav>
        <label className="motion-switch"><input type="checkbox" role="switch" checked={reduced} disabled={system} onChange={e => setManual(e.target.checked)}/>Reduce motion{system && ' (OS)'}</label>
      </div>
    </header>
    <main className="preview-wrap">
      <section className="ss-aurora hero" id="Overview" tabIndex={-1}>
        <div>
          <span className="eyebrow"><Icon name="layers" size={16}/> Development preview</span>
          <h1>Learn. Teach.<br/><span>Connect. Grow.</span></h1>
          <p>Explore Aurora Light, the design system behind SkillSwap’s student skill exchange.</p>
          <div className="actions">
            <Button onClick={() => go('Components')}>Explore components <Icon name="arrow" size={18}/></Button>
            <Button variant="secondary" onClick={() => go('Motion')}><Icon name="play" size={16}/>Try motion</Button>
          </div>
        </div>
        <ExchangeArt />
      </section>
      <Foundations />
      <section id="Components" tabIndex={-1}>
        <h2 className="section-title">Components</h2>
        <Card>
          <h3>Buttons</h3>
          <div className="actions">
            {['primary','secondary','outline','ghost'].map(v => <Button key={v} variant={v} onClick={() => notify('You tried the ' + v + ' button')}>{v[0].toUpperCase() + v.slice(1)}</Button>)}
            <Button variant="icon" aria-label="Open sample dialog" onClick={() => setDialog(true)}><Icon name="plus"/></Button>
            <Button loading={loading} onClick={() => setLoading(true)}>{loading ? 'Loading…' : 'Test loading'}</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Card>
        <h3>Student cards · Fictional examples</h3>
        <div className="preview-grid trio">{peers.map((peer,i) => <Reveal key={peer[0]} index={i}><Peer data={peer} notify={notify}/></Reveal>)}</div>
        <Reveal><Fields /></Reveal>
      </section>
      <section id="Feedback" tabIndex={-1}>
        <h2 className="section-title">Feedback &amp; loading</h2>
        <div className="preview-grid">
          <Card>
            <h3>Notifications &amp; dialogs</h3>
            <div className="actions">{['info','success','warning','error'].map(t => <Badge key={t} tone={t}>{t}</Badge>)}</div>
            <div className="actions"><Button onClick={() => notify('Sample notification delivered')}>Show toast</Button>
              <Button variant="secondary" onClick={() => setDialog(true)}>Open dialog</Button></div>
          </Card>
          <Card>
            <div className="ss-row"><h3>Sample progress</h3><strong><Counter value={amount} reduced={reduced}/>%</strong></div>
            <Progress label="Sample progress" value={amount}/>
            <div className="actions">{amount === 100 && <Checkmark/>}
              <Button variant="outline" onClick={() => setAmount(amount === 100 ? 24 : Math.min(100, amount + 20))}>{amount === 100 ? 'Reset' : 'Advance'}</Button>
            </div>
          </Card>
          <Card>
            <h3>Skeleton loading</h3>
            <div aria-busy={loading}>{loading ? <Skeleton /> : <div className="ss-row"><Checkmark/>Sample content ready</div>}</div>
            <Button variant="secondary" loading={loading} onClick={() => setLoading(true)}>{loading ? 'Loading…' : 'Replay loading'}</Button>
          </Card>
          <Card>{filled ? <><h3>Sample skill</h3><Chip>Photography</Chip><Button variant="ghost" onClick={() => setFilled(false)}>Clear sample</Button></> :
            <EmptyState title="No skills selected"><Button variant="outline" onClick={() => setFilled(true)}>Add sample skill</Button></EmptyState>}</Card>
        </div>
      </section>
      <section id="Motion" tabIndex={-1}>
        <div className="ss-row"><h2 className="section-title">Motion</h2><Button onClick={() => setReplay(replay + 1)}>Replay sequence</Button></div>
        <p>{reduced ? 'Reduced motion is on. Changes appear immediately.' : 'Watch the cards enter 50 ms apart. Move over a card to follow the light.'}</p>
        <div className="preview-grid trio" key={replay}>
          {['Discover','Exchange','Grow'].map((name,i) => <Reveal key={name} index={i}><Card spotlight className="ss-border ss-demo" style={{ '--delay': i * 50 + 'ms' }}>
            <span className="ss-number">0{i+1}</span><h3>{name}</h3>
          </Card></Reveal>)}
        </div>
        <small role="status">Sequence {replay + 1} · Development only</small>
      </section>
    </main>
    <Toast message={notice} onClose={dismiss}/>
    <Modal title="Preview dialog" open={dialog} onClose={() => setDialog(false)}>
      <p>Try confirming or cancelling. This example changes no account data.</p>
      <div className="actions"><Button variant="secondary" onClick={() => setDialog(false)}>Cancel</Button>
        <Button onClick={() => { setDialog(false); notify('Demo confirmed') }}>Confirm</Button></div>
    </Modal>
  </div>
}
