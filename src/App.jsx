import { useEffect, useState } from 'react'
import { career, credentials, otherWork, patterns, person, practice, projects, toolkit, tools } from './content'
import Figure, { isWide } from './Figures.jsx'
import './styles.css'

const resume = import.meta.env.BASE_URL + 'resume.pdf'

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch (e) { /* private mode */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return
    root.classList.add('motion')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -6% 0px' })
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Section({ id, n, name, children }) {
  return (
    <section id={id} className="section" aria-labelledby={id + '-h'}>
      <div className="row head reveal">
        <div className="margin">
          <p className="sec-no"><span aria-hidden="true">§</span> {n}</p>
        </div>
        <div className="main">
          <h2 id={id + '-h'}>{name}</h2>
        </div>
      </div>
      {children}
    </section>
  )
}

function Stack({ items }) {
  return (
    <p className="stack">
      <span className="sr">Technology: </span>
      {items.map((s, i) => <span key={s}><span className="it">{s}</span>{i < items.length - 1 ? <span className="sep" aria-hidden="true"> / </span> : null}</span>)}
    </p>
  )
}

function Project({ project, first }) {
  return (
    <article className="system row reveal" id={project.id} aria-labelledby={project.id + '-t'}>
      <div className="margin meta">
        <dl>
          <dt>Years</dt><dd>{project.years}</dd>
          <dt>Role</dt><dd>{project.role}</dd>
        </dl>
      </div>
      <div className="main">
        <h3 id={project.id + '-t'}>{project.title}</h3>
        <Stack items={project.stack} />
        {project.paragraphs.map(text => <p className="run" key={text}>{text}</p>)}
        <details className="decision">
          <summary>{project.detail[0]}</summary>
          <p className="run">{project.detail[1]}</p>
        </details>
      </div>
      {project.figures.map((f, i) => (
        <div key={f.name} className={'figure-slot' + (isWide(f.name) ? ' wide' : '')}>
          <Figure name={f.name} n={first + i} caption={f.caption} />
        </div>
      ))}
    </article>
  )
}

export default function App() {
  const [theme, toggle] = useTheme()
  useReveal()

  return (
    <>
      <a className="skip" href="#systems">Skip to case studies</a>
      <header className="masthead">
        <div className="page masthead-in">
          <a className="mark" href="#top" aria-label="Prasath Ramasamy, top of page">Prasath Ramasamy</a>
          <nav aria-label="Sections">
            <a href="#systems">Work</a>
            <a href="#more">Projects</a>
            <a href="#toolkit">Toolkit</a>
            <a href="#career">Career</a>
            <a href="#practice">Leadership</a>
            <a href="#contact">Contact</a>
            <button type="button" className="theme" onClick={toggle} aria-pressed={theme === 'dark'}>
              {theme === 'dark' ? 'Light' : 'Dark'}<span className="sr"> theme</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="top" className="page">
        <section className="opening row" aria-label="Introduction">
          <div className="margin meta">
            <div className="portrait" aria-hidden="true"><span>P<em>R</em></span></div>
            <dl>
              <dt>Employer</dt><dd>Virtusa</dd>
              <dt>Based</dt><dd>Fort Thomas, Kentucky · US remote</dd>
              <dt>Experience</dt><dd>15 years</dd>
            </dl>
          </div>
          <div className="main">
            <p className="eyebrow">{person.title}</p>
            <h1>{person.name}</h1>
            <p className="statement">
              I design and build payroll systems in C# and .NET, from importing hours to printing checks, and the AI agents that help people run them.
            </p>
            <p className="lede">
              At Virtusa, I lead engineering teams and write the Azure services they build on.
              I’ve moved pay statement generation to Azure and built industrial print services.
              Since 2026 I’ve built an agent platform for payroll: MCP tools, a workflow orchestrator
              that keeps AI-assisted pay runs under human control and a support agent on Microsoft Agent Framework.
            </p>
            <ul className="links" aria-label="Links">
              <li><a href={resume}>Résumé <span className="kind">PDF</span></a></li>
              <li><a href={person.linkedIn}>LinkedIn</a></li>
              <li><a href={person.github}>GitHub</a></li>
              <li><a href={'mailto:' + person.email}>{person.email}</a></li>
            </ul>
          </div>
        </section>

        <nav className="two-decisions row" aria-label="Case studies">
          <div className="margin"><h2 className="strip-h">Case studies</h2></div>
          <ul className="main two">
            {projects.map(project => (
              <li key={project.id}><a href={'#' + project.id}>{project.title}</a></li>
            ))}
          </ul>
        </nav>

        <Section id="systems" n="1" name="Selected work">
          {projects.map((project, index) => (
            <Project
              key={project.id}
              project={project}
              first={1 + projects.slice(0, index).reduce((n, p) => n + p.figures.length, 0)}
            />
          ))}
        </Section>

        <Section id="more" n="2" name="Other projects">
          <div className="row">
            <dl className="main practice">
              {otherWork.map(([id, title, description]) => (
                <div key={id} id={id}><dt>{title}</dt><dd>{description}</dd></div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="toolkit" n="3" name="Toolkit and design habits">
          <div className="row">
            <div className="margin" />
            <div className="main">
              <p className="label">Toolkit</p>
              <dl className="practice">
                {toolkit.map(([k, v]) => (
                  <div key={k} className="reveal"><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <p className="label toolkit-label">Recurring decisions</p>
              <dl className="practice">
                {patterns.map(([k, v]) => (
                  <div key={k} className="reveal"><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section id="career" n="4" name="Career at Virtusa">
          <div className="row">
            <div className="margin" />
            <ol className="main timeline">
              {career.map((c) => (
                <li key={c.year + c.title} className="reveal">
                  <span className="year">{c.year}</span>
                  <div>
                    <p className="ttl">{c.title}</p>
                    <p className="note">{c.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="practice" n="5" name="Engineering leadership">
          <div className="row">
            <div className="margin" />
            <div className="main">
              <dl className="practice">
                {practice.map(([k, v]) => (
                  <div key={k} className="reveal"><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="aside-cols reveal">
                <div>
                  <p className="label">Credentials</p>
                  <ul className="plain">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
                </div>
                <div>
                  <p className="label">Independent tools</p>
                  <ul className="plain">
                    {tools.map((t) => <li key={t.name}><a href={t.href}>{t.name}</a>. {t.text}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer id="contact" className="colophon">
        <div className="page">
          <div className="row">
            <div className="margin"><p className="sec-no"><span aria-hidden="true">§</span> 6</p></div>
            <div className="main">
              <h2>Contact</h2>
              <p className="mail"><a href={'mailto:' + person.email}>{person.email}</a></p>
              <ul className="links" aria-label="Elsewhere">
                <li><a href={resume}>Résumé <span className="kind">PDF</span></a></li>
                <li><a href={person.linkedIn}>LinkedIn</a></li>
                <li><a href={person.github}>GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
