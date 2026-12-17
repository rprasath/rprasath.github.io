import { useEffect, useState } from 'react'
import { experience, projects, skills, stats, work } from './work'
import Diagram from './Diagrams.jsx'
import './App.css'

const email = 'contact@prasath.me'
const linkedIn = 'https://www.linkedin.com/in/prasathramasamy/'
const github = 'https://github.com/rprasath'
const resume = import.meta.env.BASE_URL + 'resume.pdf'
const headshot = import.meta.env.BASE_URL + 'headshot.jpg'

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch (e) {}
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Portrait() {
  const [ok, setOk] = useState(true)
  return (
    <div className="portrait">
      {ok ? <img src={headshot} alt="Prasath Ramasamy" onError={() => setOk(false)} /> : <span aria-hidden="true">PR</span>}
    </div>
  )
}

function Icon({ d }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
const ArrowUR = 'M7 17L17 7M9 7h8v8'

function SectionHead({ kicker, title, children }) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </div>
  )
}

export default function App() {
  const [theme, toggleTheme] = useTheme()
  useReveal()
  const [featured, ...rest] = work

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top"><span className="mono">PR</span>Prasath Ramasamy</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
            <button className="icon-btn" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              {theme === 'dark'
                ? <Icon d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z" />
                : <Icon d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />}
            </button>
            <a className="btn btn-small" href={resume}>Résumé</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        <section className="hero" id="top">
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="reveal">
              <p className="pill"><span className="dot" />Open to Staff and Principal AI engineering roles · US remote</p>
              <h1>I build AI agent systems that enterprise payroll can rely on.</h1>
              <p className="hero-sub">
                Software architect with 15 years on payroll, tax and HR platforms. I lead three engineering
                teams and write the core of what we ship, in .NET and TypeScript on Azure.
              </p>
              <div className="cta">
                <a className="btn" href="#work">See selected work</a>
                <a className="btn btn-ghost" href={resume}>Download résumé <Icon d={ArrowUR} /></a>
              </div>
            </div>
            <aside className="profile-card reveal" aria-label="Profile">
              <Portrait />
              <div>
                <p className="pc-name">Prasath Ramasamy</p>
                <p className="pc-role">Architect, Technology · Virtusa</p>
                <p className="pc-loc">Fort Thomas, Kentucky</p>
              </div>
              <ul className="pc-links">
                <li><a href={github}>GitHub <Icon d={ArrowUR} /></a></li>
                <li><a href={linkedIn}>LinkedIn <Icon d={ArrowUR} /></a></li>
                <li><a href={'mailto:' + email}>Email <Icon d={ArrowUR} /></a></li>
              </ul>
            </aside>
          </div>

          <div className="wrap">
            <dl className="stats reveal">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}{s.unit && <span> {s.unit}</span>}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="work">
          <div className="wrap">
            <SectionHead kicker="Selected work" title="Problems I've owned end to end">
              Client systems are described by pattern. I'm happy to go deeper in conversation.
            </SectionHead>

            <article className="card card-featured reveal" id={featured.id}>
              <div className="card-body">
                <p className="tag">{featured.tag}<span>{featured.years}</span></p>
                <h3>{featured.title}</h3>
                <p className="card-sum">{featured.summary}</p>
                <dl className="points">
                  {featured.points.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <ul className="chips">{featured.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
              <Diagram name={featured.diagram} />
            </article>

            <div className="card-grid">
              {rest.map((w) => (
                <article className="card reveal" id={w.id} key={w.id}>
                  <Diagram name={w.diagram} />
                  <div className="card-body">
                    <p className="tag">{w.tag}<span>{w.years}</span></p>
                    <h3>{w.title}</h3>
                    <p className="card-sum">{w.summary}</p>
                    <ul className="chips">{w.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="experience">
          <div className="wrap two-col">
            <SectionHead kicker="Experience" title="Virtusa, 2011 to now">
              Consultant to a US payroll and HR software company since 2013. Earlier, healthcare software.
              Independently, I've built and run SaaS products for early-stage companies.
            </SectionHead>
            <ol className="timeline reveal">
              {experience.map((e) => (
                <li key={e.period}>
                  <p className="tl-period">{e.period}</p>
                  <p className="tl-role">{e.role}</p>
                  <p className="tl-detail">{e.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="wrap two-col">
            <SectionHead kicker="Toolkit" title="What I work with" />
            <div className="skills reveal">
              {skills.map(([label, items]) => (
                <div key={label}>
                  <p className="skill-label">{label}</p>
                  <ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
              ))}
              <div className="creds">
                <p className="skill-label">Credentials</p>
                <p>Microsoft Certified: Azure Solutions Architect Expert · Azure Developer Associate · Azure Administrator Associate</p>
                <p>B.E., Electronics and Communication Engineering, Anna University</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="wrap">
            <SectionHead kicker="Open source" title="Side projects" />
            <div className="oss-grid">
              {projects.map((p) => (
                <a className="card oss reveal" href={p.href} key={p.name}>
                  <div>
                    <p className="tag">{p.lang}</p>
                    <h3>{p.name}</h3>
                    <p className="card-sum">{p.text}</p>
                  </div>
                  <span className="oss-arrow"><Icon d={ArrowUR} /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-inner reveal">
            <div>
              <h2>Building agent systems that have to be right?</h2>
              <p>I'm happy to talk about Staff and Principal roles, or to compare notes on agent design.</p>
            </div>
            <div className="cta">
              <a className="btn" href={'mailto:' + email}>{email}</a>
              <a className="btn btn-ghost" href={linkedIn}>LinkedIn <Icon d={ArrowUR} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© {new Date().getFullYear()} Prasath Ramasamy</p>
          <p><a href={github}>GitHub</a><a href={linkedIn}>LinkedIn</a><a href={resume}>Résumé</a></p>
        </div>
      </footer>
    </>
  )
}
