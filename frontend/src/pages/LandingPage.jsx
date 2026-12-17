import { Link } from 'react-router'
import { Card, Icon } from '../components/Foundation.jsx'
import { ExchangeArt } from './ExchangeArt.jsx'

const steps = [
  ['Create an account', 'Start with your name, email and password. You can explore and learn without a teaching profile.'],
  ['Discover students', 'Look for someone who teaches a skill you want to learn. See what they want to learn, too.'],
  ['Connect and schedule', 'Discuss your goals, choose a topic and agree on a time to meet.'],
  ['Exchange knowledge', 'Spend skill credits to learn from a peer and earn them by teaching a skill of your own.'],
]

const features = [
  ['Skill discovery', 'Search for students by the skills they teach.'],
  ['Complementary matches', 'See both sides of a match, like learning guitar from a student who wants your help with Python.'],
  ['Student connections', 'Send requests and keep track of learning partners.'],
  ['Real-time messaging', 'Discuss questions and coordinate your next session in a private conversation.'],
  ['Audio and video sessions', 'Meet one-to-one with controls for your camera and microphone.'],
  ['Skill credits', 'Follow the credits you earn and spend in your transaction history.'],
  ['Teaching evidence', 'Explore work that shows how a student has used a particular skill.'],
  ['Ratings and feedback', 'Share what helped you learn and read feedback from other learners.'],
]

export default function LandingPage() {
  return <>
    <section className="ss-aurora hero">
      <div>
        <span className="eyebrow"><Icon name="layers" size={16} />Student skill exchange</span>
        <h1><span className="visually-hidden">SkillSwap </span>Learn. Teach.<br/><span>Connect. Grow.</span></h1>
        <p>Learn a new skill from another student and share one of your own. SkillSwap is a preview of a student network where you exchange skills using credits instead of money.</p>
        <div className="actions">
          <Link className="btn ss-btn btn-primary" to="/register">Get started <Icon name="arrow" size={18} /></Link>
          <Link className="btn ss-btn btn-secondary" to="#how-it-works">How it works</Link>
        </div>
      </div>
      <ExchangeArt />
    </section>

    <section className="landing-section" aria-labelledby="how-it-works">
      <h2 id="how-it-works" tabIndex={-1}>How it works</h2>
      <ol className="journey">
        {steps.map(([title, description], i) => <li key={title}>
          <span className="ss-number" aria-hidden="true">0{i + 1}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
      <p>Want to teach? Complete your profile and submit qualifying evidence for each skill you want to teach.</p>
    </section>

    <section className="landing-section" aria-labelledby="features">
      <h2 id="features" tabIndex={-1}>Planned features</h2>
      <p>SkillSwap is in development. Here’s what we’re building for students.</p>
      <div className="feature-list">
        {features.map(([title, description]) => <div key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>)}
      </div>
    </section>

    <div className="landing-pair">
      <Card>
        <h2 id="skill-credits" tabIndex={-1}>Skill credits</h2>
        <p>Earn credits by teaching and spend them on skills you’d like to learn. You can teach one student and learn from another.</p>
        <p>For example, you could help a classmate with calculus and use your credits to learn photography from a different student. No payment is involved.</p>
      </Card>
      <Card>
        <h2 id="teaching-evidence" tabIndex={-1}>Teaching evidence</h2>
        <p>In My Profile, use Edit Profile to add a certificate, GitHub repository or completed project for each teaching skill. You can also share an optional portfolio.</p>
        <p>Review a potential learning partner’s shared evidence before choosing a session. A submission alone doesn’t mean someone has independently verified it.</p>
      </Card>
    </div>

    <section className="landing-cta">
      <h2>What would you like to learn?</h2>
      <div className="actions">
        <Link className="btn ss-btn btn-primary" to="/register">Create an account</Link>
        <Link className="btn ss-btn btn-secondary" to="/login">Log in</Link>
      </div>
    </section>
  </>
}
