import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { socials, entries, previousWork } from '../../data/site'
import { Org } from '../SiteChrome'

const ext = { target: '_blank', rel: 'noreferrer' }
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const ids = entries.map((e) => slug(e.title))

// Tracks which card is in view, for the side index.
function useActiveCard() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((list) => {
      list.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-35% 0px -55% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

// Inline social link by its label in `socials` (email opens in the mail app, the rest in a new tab).
function SocialLink({ label }) {
  const s = socials.find((x) => x.label === label)
  return <a href={s.href} {...(s.href.startsWith('mailto:') ? {} : ext)}>{label}</a>
}

function Card({ e }) {
  return (
    <article id={slug(e.title)} className={`card card-${e.layout || 'half'}`}>
      <Link to={e.to} className="card-link">
        <div className={`card-img ${e.logoCard ? 'card-img-logo' : ''}`}><img src={e.img} alt="" loading="lazy" style={e.pos ? { objectPosition: e.pos } : undefined} />{e.badge && <span className="card-badge"><img src={e.badge} alt="" /></span>}</div>
        <div className="card-text">
          <p className="meta card-meta">{e.date} · {e.kind.toLowerCase()}{e.award && ` · ${e.award.toLowerCase()}`}</p>
          <h2 className="card-title">{e.title}</h2>
          <p className="card-sum">{e.summary}</p>
        </div>
      </Link>
      {e.also && <p className="card-also">also: <Link to={e.also.to}>{e.also.title}</Link></p>}
    </article>
  )
}

export const Home = () => {
  const active = useActiveCard()
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <section className="intro" aria-label="Introduction">
        <h1 className="page-title">Seif Otefa <span className="accent tagline">engineer and creator</span></h1>
        <p>
          I&apos;m Seif, a growth engineer at <Org name="Steel" logo="/assets/logos/steel.png" href="https://steel.dev" />.
        </p>
        <p>
          I also build special projects for{' '}
          <Org name="CMCC Global" logo="/assets/logos/cmcc.png" href="https://www.cmcc.vc" /> as a part-time software
          engineer, and study CS at{' '}
          <Org name="McMaster" logo="/assets/logos/mcmaster.png" href="https://future.mcmaster.ca/programs/computer-science/" />.
        </p>
        {!expanded && (
          <p><button type="button" className="read-toggle" aria-expanded="false" onClick={() => setExpanded(true)}>read more</button></p>
        )}
        {expanded && <div className="read-more">
          <p>
            Previously, I was a member of technical staff at{' '}
            <Org name="Backboard" logo="/assets/logos/backboard_io_logo.png" to="/blog/backboard" />, where I built Backboard
            Studio and launched the ambassador program. Before that, I was{' '}
            {previousWork.map((w, i) => (
              <span key={w.name}>
                {w.role} at <Org name={w.name} logo={w.logo} to={w.to} />
                {i < previousWork.length - 2 ? ', ' : i === previousWork.length - 2 ? ', and ' : '.'}
              </span>
            ))}
          </p>
          <p>
            I&apos;ve built projects like <Link to="/blog/frontline">Frontline</Link>,{' '}
            <a href="https://gta-the-6.onrender.com/" {...ext}>GTA: THE 6</a>,{' '}
            <a href="https://www.notipply.com/" {...ext}>Notipply</a>,{' '}
            <a href="https://notchii.xyz" {...ext}>Notchii</a> and{' '}
            <a href="https://usejinsa.co" {...ext}>Jinsa</a>, and won 6 hackathons along the way.
          </p>
          <p>
            I&apos;ve also taught CS106A at <Org name="Stanford" logo="/assets/logos/stanford.png" to="/blog/cip2025" />.
            Outside engineering, I <Link to="/archive">write</Link> about technology, startups and culture, and create{' '}
            <a href="https://www.instagram.com/seifoai/" {...ext}>AI-focused content</a>.
          </p>
          <p><button type="button" className="read-toggle" aria-expanded="true" onClick={() => setExpanded(false)}>read less</button></p>
        </div>}

        <p>
          You can reach me on <SocialLink label="X" />, <SocialLink label="GitHub" />, <SocialLink label="LinkedIn" />,
          or <SocialLink label="Email" />. Also, check out my <SocialLink label="Instagram" />!
        </p>

        <figure className="photo">
          <img src="/assets/toronto-dither.png" alt="Toronto street with the CN Tower in the distance" width="320" height="165" />
        </figure>

        <a href="#feed" className="scroll-cue" aria-label="Scroll to projects and writing">↓</a>
      </section>

      <section id="feed" className="feed" aria-label="Work, projects and writing">
        <nav className="feed-index" aria-label="On this page">
          <ul>
            {entries.map((e) => {
              const id = slug(e.title)
              return <li key={id}><a href={`#${id}`} className={active === id ? 'on' : undefined}>{e.title}</a></li>
            })}
          </ul>
        </nav>

        {entries.map((e) => <Card key={e.title} e={e} />)}

      </section>
    </>
  )
}
