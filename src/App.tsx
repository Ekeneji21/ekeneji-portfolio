import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import './App.css'
import {
  contact,
  coursework,
  engineeringAreas,
  navLinks,
  projectFilters,
  projects,
  remoteNotes,
  roboticsFacts,
  roboticsSkills,
  robots,
  roleGroups,
  servicePrinciples,
  skills,
  supportAreas,
  ticketSteps,
  type IconName,
  type Project,
  type ProjectFilter,
} from './content'

const currentYear = new Date().getFullYear()
const HARARE_UTC_OFFSET = 2
const harareTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Harare',
  hour: '2-digit',
  minute: '2-digit',
})

const featuredProjects = projects.filter((project) => project.featured)
const otherProjects = projects.filter((project) => !project.featured)
// Builds without a photo get a text card instead of an empty image box.
const photoRobots = robots.filter((robot) => robot.image)
const textRobots = robots.filter((robot) => !robot.image)

function matchesFilter(project: Project, filter: ProjectFilter) {
  return filter === 'all' || project.category === filter
}

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  copy: (
    <>
      <rect height="11" rx="2" width="11" x="9" y="9" />
      <path d="M5 15V6a2 2 0 0 1 2-2h8" />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
}

function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" className="icon" fill="none" viewBox="0 0 24 24">
      {iconPaths[name]}
    </svg>
  )
}

function useHarareClock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const difference = HARARE_UTC_OFFSET + now.getTimezoneOffset() / 60
  let relative = 'same time zone as you'
  if (difference !== 0) {
    relative = `${Math.abs(difference)} h ${difference > 0 ? 'ahead of' : 'behind'} you`
  }

  return { time: harareTime.format(now), relative }
}

type Theme = 'light' | 'dark'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme-v2', theme)
    } catch {
      // Storage can be unavailable (private mode); the theme still applies.
    }
  }, [theme])

  return [theme, () => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))] as const
}

function SectionHead({ id, label, title, intro }: { id: string; label: string; title: string; intro?: ReactNode }) {
  return (
    <div className="section-head">
      <p className="label">{label}</p>
      <div>
        <h2 id={id}>{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
    </div>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.link && !project.repo) return null
  return (
    <div className="project-links">
      {project.link && (
        <a href={project.link} rel="noreferrer" target="_blank">
          {project.linkLabel} <Icon name="arrow" />
        </a>
      )}
      {project.repo && (
        <a href={project.repo} rel="noreferrer" target="_blank">
          {project.repoLabel} <Icon name="arrow" />
        </a>
      )}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all')
  const [copied, setCopied] = useState(false)
  const [contactStatus, setContactStatus] = useState('')
  const [sending, setSending] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const clock = useHarareClock()

  const visibleProjects = otherProjects.filter((project) => matchesFilter(project, projectFilter))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    if (form.get('_honey')) return
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const company = String(form.get('company') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const subject = `Portfolio enquiry from ${name}`

    setSending(true)
    setContactStatus('Sending your message…')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, company, message, _subject: subject, _template: 'table' }),
      })
      const result = (await response.json()) as { success?: boolean | string }
      if (!response.ok || String(result.success) !== 'true') throw new Error('Not delivered')
      formElement.reset()
      setContactStatus(`Thanks ${name}, your message has been sent. I’ll reply to ${email} soon.`)
    } catch {
      // Fall back to the visitor's email app so the message is never lost.
      const body = encodeURIComponent(
        `Name: ${name}\nReply email: ${email}${company ? `\nCompany: ${company}` : ''}\n\n${message}`,
      )
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${body}`
      setContactStatus(
        `The form couldn’t send just now, so your email app should open with the message ready. You can also email ${contact.email} directly.`,
      )
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            Ekeneji Gomo
          </a>
          <nav
            aria-label="Main navigation"
            className={`main-nav${menuOpen ? ' is-open' : ''}`}
            id="main-nav"
          >
            {navLinks.map((link) => (
              <a
                aria-current={activeSection === link.id ? 'true' : undefined}
                href={`#${link.id}`}
                key={link.id}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <a className="button button-primary nav-cta" href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
          <div className="header-actions">
            <button
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="icon-button"
              onClick={toggleTheme}
              type="button"
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button
              aria-controls="main-nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section aria-labelledby="hero-title" className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="label">Software Engineer · Harare, Zimbabwe</p>
              <h1 id="hero-title">Ekeneji Tanaka Gomo</h1>
              <p className="hero-lead">
                I build and maintain full stack web applications, from a
                telemedicine platform to an HR and payroll system running in
                production.
              </p>
              <p className="hero-intro">
                I also build and teach Arduino robotics, and bring hands-on IT
                support and client service experience. Available for remote
                work across UK and European hours.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">
                  Get in touch
                </a>
                <a className="button button-secondary" href="#projects">
                  View projects
                </a>
                <a className="button button-secondary" href={contact.cv} rel="noreferrer" target="_blank">
                  CV
                </a>
              </div>
              <p className="availability">
                <span className="status-dot" /> Open to remote roles · {clock.time} in Harare ({clock.relative})
              </p>
            </div>
            <figure className="hero-portrait">
              <img
                alt="Portrait of Ekeneji Tanaka Gomo"
                fetchPriority="high"
                src="/ekeneji-portrait.jpg"
              />
            </figure>
          </div>

          <div className="container">
            <dl className="facts">
              <div>
                <dt>BSc Software Engineering</dt>
                <dd>Year 3, University of Zimbabwe</dd>
              </div>
              <div>
                <dt>Projects shipped</dt>
                <dd>{projects.length}, including 1 in production</dd>
              </div>
              <div>
                <dt>Robotics</dt>
                <dd>Arduino builds and teaching at AfriGenius</dd>
              </div>
              <div>
                <dt>Time zone</dt>
                <dd>CAT, UTC+2</dd>
              </div>
            </dl>
          </div>
        </section>

        <section aria-labelledby="about-title" className="section" id="about">
          <div className="container">
            <SectionHead id="about-title" label="About" title="Engineer first, with a support background." />
            <div className="about-body">
              <p>
                I&apos;m a Year 3 Software Engineering student at the
                University of Zimbabwe who ships real products. Through
                Crestline Systems I&apos;ve built MediCrest (telemedicine and an
                online pharmacy), Crestline SmartHR (HR and payroll, live in
                production) and websites for businesses across Zimbabwe.
              </p>
              <p>
                I also work with robotics at AfriGenius STEM Academy, where
                learners build Arduino robots, and I built the academy&apos;s
                platform. Alongside that I have hands-on IT support experience,
                so I can follow a problem from a user&apos;s screen to the
                network, the account or the code behind it, and explain the fix
                without jargon.
              </p>
              <div className="inline-links">
                <a href={contact.linkedin} rel="noreferrer" target="_blank">
                  LinkedIn <Icon name="arrow" />
                </a>
                <a href={contact.github} rel="noreferrer" target="_blank">
                  GitHub <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="experience-title" className="section section-alt" id="experience">
          <div className="container">
            <SectionHead id="experience-title" label="Experience" title="Experience and education" />
            <ol className="timeline">
              <li>
                <p className="timeline-meta">Crestline Systems</p>
                <div>
                  <h3>Founder &amp; software developer</h3>
                  <p>
                    Building and running MediCrest, Crestline SmartHR (in
                    production) and websites for businesses such as New Dream
                    Glass and ARGOM Group.
                  </p>
                </div>
              </li>
              <li>
                <p className="timeline-meta">AfriGenius STEM Academy</p>
                <div>
                  <h3>Robotics &amp; coding</h3>
                  <p>
                    Coaching learners through Arduino robot builds and
                    competitions, and building the academy&apos;s learning
                    platform.
                  </p>
                </div>
              </li>
              <li>
                <p className="timeline-meta">Practical experience</p>
                <div>
                  <h3>IT support &amp; systems</h3>
                  <p>
                    Troubleshooting workplace systems and devices, supporting
                    users with Windows and Microsoft 365, and configuring
                    networks and printers.
                  </p>
                </div>
              </li>
              <li>
                <p className="timeline-meta">2023 – present</p>
                <div>
                  <h3>BSc Honours in Software Engineering</h3>
                  <p>University of Zimbabwe · Year 3</p>
                  <p className="coursework">{coursework.join(' · ')}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section aria-labelledby="projects-title" className="section" id="projects">
          <div className="container">
            <SectionHead
              id="projects-title"
              intro="Products I've designed, built and deployed, most of them still running and looked after."
              label="Projects"
              title="Selected work"
            />

            <div className="featured-list">
              {featuredProjects.map((project) => (
                <article className="featured" key={project.name}>
                  <div className="featured-media">
                    {project.image && (
                      <img alt={project.imageAlt ?? `${project.name} preview`} loading="lazy" src={project.image} />
                    )}
                  </div>
                  <div className="featured-body">
                    <p className="project-type">
                      {project.type} <span>· {project.note}</span>
                    </p>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <p className="stack">{project.stack.join(' · ')}</p>
                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>

            <div className="more-head">
              <h3>More projects</h3>
              <div aria-label="Filter projects" className="filter-bar" role="group">
                {projectFilters.map((filter) => (
                  <button
                    aria-pressed={projectFilter === filter.id}
                    className="filter-button"
                    key={filter.id}
                    onClick={() => setProjectFilter(filter.id)}
                    type="button"
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-media">
                    {project.image && (
                      <img alt={project.imageAlt ?? `${project.name} preview`} loading="lazy" src={project.image} />
                    )}
                  </div>
                  <div className="project-body">
                    <p className="project-type">
                      {project.type} <span>· {project.note}</span>
                    </p>
                    <h4>{project.name}</h4>
                    <p>{project.description}</p>
                    <p className="stack">{project.stack.join(' · ')}</p>
                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="engineering-title" className="section section-alt" id="engineering">
          <div className="container">
            <SectionHead
              id="engineering-title"
              intro="What I can take on in a software team, and where I've done it."
              label="Capabilities"
              title="Engineering capabilities"
            />
            <div className="capabilities">
              {engineeringAreas.map((area) => (
                <article key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <p className="stack">{area.tags.join(' · ')}</p>
                  <p className="used-in">Used in: {area.proof}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="robotics-title" className="section" id="robotics">
          <div className="container">
            <SectionHead
              id="robotics-title"
              intro="Arduino and ESP32 builds with sensors, servos and motor drivers, written in C/C++. At AfriGenius STEM Academy I coach learners through the same builds."
              label="Robotics"
              title="Robotics and embedded systems"
            />
            <div className="robot-grid">
              {photoRobots.map((robot) => (
                <article className="robot-card" key={robot.title}>
                  <div className="robot-media">
                    <img alt={robot.imageAlt ?? robot.title} loading="lazy" src={robot.image} />
                  </div>
                  <div className="robot-body">
                    <h3>{robot.title}</h3>
                    <p>{robot.description}</p>
                    <p className="stack">{robot.tech.join(' · ')}</p>
                  </div>
                </article>
              ))}
            </div>
            {textRobots.map((robot) => (
              <article className="robot-wide" key={robot.title}>
                <h3>{robot.title}</h3>
                <p>{robot.description}</p>
                <p className="stack">{robot.tech.join(' · ')}</p>
              </article>
            ))}
            <div className="academy">
              <img
                alt="Four orange robot cars built by learners, two with ultrasonic sensors and two with wireless gamepads, on a shelf"
                className="academy-photo"
                loading="lazy"
                src="/robotics/robot-fleet.jpg"
              />
              <div>
                <h3>AfriGenius STEM Academy</h3>
                <p>
                  Robotics and coding programmes for young learners, from a
                  first gamepad car to competition robots, run on a platform I
                  built.
                </p>
                <a className="text-link" href="https://afrigenus.vercel.app" rel="noreferrer" target="_blank">
                  Visit the academy platform <Icon name="arrow" />
                </a>
              </div>
              <dl className="academy-facts">
                {roboticsFacts.map((fact) => (
                  <div key={fact.label}>
                    <dd>{fact.value}</dd>
                    <dt>{fact.label}</dt>
                  </div>
                ))}
              </dl>
              <p className="stack academy-skills">{roboticsSkills.join(' · ')}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="support-title" className="section section-alt" id="support">
          <div className="container">
            <SectionHead
              id="support-title"
              intro="Alongside engineering, I can work on a help desk or client services team: first-line support, hands-on fixes and clear communication."
              label="IT support & client services"
              title="Supporting the people who use the systems"
            />
            <div className="support-table">
              {supportAreas.map((area) => (
                <div className="support-row" key={area.code}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <p className="stack">{area.tools.join(' · ')}</p>
                </div>
              ))}
            </div>

            <div className="support-columns">
              <div>
                <h3 className="subhead">How I handle a ticket</h3>
                <ol className="numbered">
                  {ticketSteps.map((step) => (
                    <li key={step.title}>
                      <strong>{step.title}.</strong> {step.description}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="subhead">How I look after clients</h3>
                <ol className="numbered">
                  {servicePrinciples.map((principle) => (
                    <li key={principle.title}>
                      <strong>{principle.title}.</strong> {principle.description}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <dl className="remote-notes">
              {remoteNotes.map((note) => (
                <div key={note.label}>
                  <dt>{note.value}</dt>
                  <dd>{note.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="skills-title" className="section" id="skills">
          <div className="container">
            <SectionHead id="skills-title" label="Skills" title="Technical skills" />
            <dl className="skills-table">
              {skills.map((group) => (
                <div key={group.title}>
                  <dt>{group.title}</dt>
                  <dd>{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="roles-title" className="section section-alt" id="roles">
          <div className="container">
            <SectionHead
              id="roles-title"
              intro="Remote, full-time, part-time or contract."
              label="Open to"
              title="Roles I'm looking for"
            />
            <div className="role-groups">
              {roleGroups.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="role-list">
                    {group.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="section contact" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="label">Contact</p>
              <h2 id="contact-title">Let&apos;s talk about your team.</h2>
              <p>
                I&apos;m open to remote software engineering roles, and to IT
                support, client services and robotics teaching roles, as well
                as freelance projects.
              </p>
              <dl className="contact-methods">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <button
                      aria-label={copied ? 'Email address copied' : 'Copy email address'}
                      className="copy-button"
                      onClick={copyEmail}
                      type="button"
                    >
                      <Icon name={copied ? 'check' : 'copy'} />
                    </button>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={contact.phoneHref}>{contact.phone}</a>
                  </dd>
                </div>
                <div>
                  <dt>LinkedIn</dt>
                  <dd>
                    <a href={contact.linkedin} rel="noreferrer" target="_blank">
                      linkedin.com/in/ekeneji-gomo
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <a href={contact.github} rel="noreferrer" target="_blank">
                      github.com/Ekeneji21
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>
                    {contact.location} · {clock.time} now
                  </dd>
                </div>
              </dl>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="field-row">
                <label>
                  Your name
                  <input autoComplete="name" maxLength={100} name="name" required />
                </label>
                <label>
                  Company <em>(optional)</em>
                  <input autoComplete="organization" maxLength={120} name="company" />
                </label>
              </div>
              <label>
                Your email
                <input autoComplete="email" maxLength={254} name="email" required type="email" />
              </label>
              <label>
                Message
                <textarea maxLength={4000} name="message" required rows={5} />
              </label>
              <input
                aria-hidden="true"
                autoComplete="off"
                className="honeypot"
                name="_honey"
                tabIndex={-1}
                type="text"
              />
              <button className="button button-primary" disabled={sending} type="submit">
                {sending ? 'Sending…' : 'Send message'}
              </button>
              <p aria-live="polite" className="form-status">
                {contactStatus}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {currentYear} Ekeneji Tanaka Gomo</span>
          <div className="footer-links">
            <a href={contact.linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
            <a href={contact.github} rel="noreferrer" target="_blank">
              GitHub
            </a>
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href="#home">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
