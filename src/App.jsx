import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowUp, BriefcaseBusiness, Code2, Download, ExternalLink,
  GitFork, GraduationCap, Users, Mail, MapPin, Menu, Server,
  ShoppingBag, Terminal, X, Layers3
} from 'lucide-react'
import { portfolio } from './data/portfolioData'

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.55 },
}

function SocialLink({ href, label, icon: Icon }) {
  if (!href) return null
  return (
    <a className="icon-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon size={19} />
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav-shell ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Go to home"><span>SK</span></a>
        <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
          <a className="nav-resume" href={portfolio.resume} download onClick={() => setOpen(false)}>
            <Download size={16} /> Resume
          </a>
        </div>
      </nav>
    </header>
  )
}

function TypingRoles() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % portfolio.roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [])
  return <span className="typing-role" key={portfolio.roles[index]}>{portfolio.roles[index]}</span>
}

function Hero() {
  const [photoError, setPhotoError] = useState(false)
  const [resumeStatus, setResumeStatus] = useState('')

  const downloadResume = async (event) => {
    event.preventDefault()
    try {
      const response = await fetch(portfolio.resume, { method: 'HEAD' })
      if (!response.ok) throw new Error('Resume not found')
      const link = document.createElement('a')
      link.href = portfolio.resume
      link.download = 'Shubham-Kumar-Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      setResumeStatus('Resume PDF is not available yet.')
    }
  }

  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">
        <motion.div className="hero-copy" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
          <div className="status-badge"><span /> {portfolio.status}</div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>{portfolio.name}</h1>
          <h2><TypingRoles /></h2>
          <p className="hero-intro">
            I build practical web applications using Java, Spring Boot, React and databases.
            I enjoy turning real-world problems into clean, reliable software.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects <ArrowDown size={18} /></a>
            <a className="button secondary" href={portfolio.resume} onClick={downloadResume}><Download size={18} /> Download Resume</a>
            <a className="text-button" href="#contact">Contact Me</a>
          </div>
          {resumeStatus && <p className="resume-status" role="status">{resumeStatus}</p>}
          <div className="social-row" aria-label="Social profiles">
            <SocialLink href={portfolio.social.github} label="GitHub" icon={GitFork} />
            <SocialLink href={portfolio.social.linkedin} label="LinkedIn" icon={Users} />
            <SocialLink href={portfolio.social.leetcode} label="LeetCode" icon={Code2} />
          </div>
        </motion.div>
        <motion.div className="portrait-wrap" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="portrait-frame">
            {!photoError ? (
              <img src="/images/profile.jpg" alt="Portrait of Shubham Kumar" onError={() => setPhotoError(true)} />
            ) : (
              <div className="portrait-fallback" role="img" aria-label="Shubham Kumar initials">SK</div>
            )}
            <div className="portrait-tag"><span /><span>Backend</span></div>
          </div>
          <div className="code-card" aria-hidden="true"><Terminal size={16} /><code><span>const</span> developer = <b>"Shubham"</b>;</code></div>
        </motion.div>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <motion.div className="section-heading" {...reveal}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </motion.div>
  )
}

function About() {
  const cards = [
    { icon: Server, title: 'Backend Development', text: 'Building APIs and application logic with Java and Spring Boot.' },
    { icon: Layers3, title: 'Problem Solving', text: 'Practicing clear, structured solutions for real programming challenges.' },
    { icon: BriefcaseBusiness, title: 'Full-Stack Projects', text: 'Connecting React interfaces with dependable backend services.' },
  ]
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading eyebrow="01 / About" title="A little about me" />
        <div className="about-grid">
          <motion.div className="about-copy" {...reveal}>
            <p>I am a Computer Science Engineering(Data Science) student at Ajay Kumar Garg Engineering College, Ghaziabad, currently preparing to graduate in 2026.</p>
            <p>My main interest lies in Java backend development and software engineering. I work with Java, Spring Boot, REST APIs, SQL, React and modern development tools, and I enjoy building practical projects that help me understand how real applications are designed.</p>
            <a className="inline-link" href="#skills">Explore my skills <ArrowDown size={16} /></a>
          </motion.div>
          <div className="about-cards">
            {cards.map(({ icon: Icon, title, text }, index) => (
              <motion.article className="info-card" key={title} {...reveal} transition={{ duration: 0.5, delay: index * 0.08 }}>
                <div className="card-icon"><Icon size={21} /></div>
                <div><h3>{title}</h3><p>{text}</p></div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading eyebrow="02 / Skills" title="Tools I work with" intro="Technologies I use to design, build and improve software projects." />
        <div className="skills-grid">
          {portfolio.skills.map((group, index) => (
            <motion.article className="skill-card" key={group.category} {...reveal} transition={{ duration: 0.5, delay: index * 0.06 }}>
              <h3>{group.category}</h3>
              <div className="skill-list">
                {group.items.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({ project }) {
  const icons = { blue: ShoppingBag, violet: BriefcaseBusiness, cyan: MapPin, green: GraduationCap }
  const Icon = icons[project.accent] || Code2
  return (
    <div className={`project-visual ${project.accent}`}>
      <div className="browser-bar"><i /><i /><i /></div>
      <div className="mockup-content">
        <div className="mockup-sidebar"><Icon size={22} /><span /><span /><span /></div>
        <div className="mockup-main">
          <div className="mockup-head"><span /><span /></div>
          <div className="mockup-cards"><i /><i /><i /></div>
        </div>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading eyebrow="03 / Projects" title="Selected work" intro="A selection of applications and concepts built while developing my engineering skills." />
        <div className="projects-grid">
          {portfolio.projects.map((project, index) => (
            <motion.article className="project-card" key={project.name} {...reveal} transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}>
              <ProjectVisual project={project} />
              <div className="project-body">
                <div className="project-topline">
                  <p>{project.type}</p>
                  <span className={`project-status ${project.status === 'Completed' ? 'complete' : ''}`}>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-actions">
                  {project.github ? (
                    <a className="button small secondary" href={project.github} target="_blank" rel="noopener noreferrer"><GitFork size={16} /> GitHub</a>
                  ) : (
                    <button className="button small secondary disabled" type="button" disabled title="Repository link coming soon"><GitFork size={16} /> Repository soon</button>
                  )}
                  {project.live ? (
                    <a className="button small primary" href={project.live} target="_blank" rel="noopener noreferrer">Live Demo <ExternalLink size={15} /></a>
                  ) : (
                    <button className="button small primary disabled" type="button" disabled><ExternalLink size={15} /> Demo soon</button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading eyebrow="04 / Education" title="Academic background" />
        <motion.article className="education-card" {...reveal}>
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div className="education-main">
            <p className="education-degree">B.Tech — Computer Science and Engineering(Data Science)</p>
            <h3>Ajay Kumar Garg Engineering College</h3>
            <p><MapPin size={15} /> Ghaziabad, Uttar Pradesh</p>
          </div>
          <div className="education-date"><span>2022</span><i /><span>2026</span></div>
        </motion.article>
      </div>
    </section>
  )
}

function CodingProfiles() {
  const profiles = [
    { name: 'GitHub', icon: GitFork, text: 'Explore my repositories and coding projects.', href: portfolio.social.github, label: 'View GitHub' },
    { name: 'LeetCode', icon: Code2, text: 'Review my problem-solving practice and submissions.', href: portfolio.social.leetcode, label: 'View LeetCode' },
    { name: 'LinkedIn', icon: Users, text: 'Connect with me and view my professional profile.', href: portfolio.social.linkedin, label: 'View LinkedIn' },
  ]
  return (
    <section className="section profile-section">
      <div className="container">
        <SectionHeading eyebrow="05 / Profiles" title="Find me online" />
        <div className="profile-grid">
          {profiles.map(({ name, icon: Icon, text, href, label }, index) => (
            <motion.article className="profile-card" key={name} {...reveal} transition={{ duration: 0.5, delay: index * 0.07 }}>
              <div className="profile-icon"><Icon size={24} /></div>
              <h3>{name}</h3><p>{text}</p>
              <a href={href} target="_blank" rel="noopener noreferrer">{label} <ExternalLink size={15} /></a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Please enter a valid email.'
    if (!values.subject.trim()) nextErrors.subject = 'Please add a subject.'
    if (!values.message.trim()) nextErrors.message = 'Please enter a message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const subject = encodeURIComponent(values.subject)
    const body = encodeURIComponent(`Hi Shubham,\n\n${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`)
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="06 / Contact" title="Let's build something" intro="Have an opportunity or a project in mind? Send me a message." />
        <div className="contact-grid">
          <motion.div className="contact-info" {...reveal}>
            <p className="contact-kicker">Get in touch</p>
            <h3>I'm always interested in learning about new opportunities.</h3>
            <p>For roles, projects or collaborations, the quickest way to reach me is by email or LinkedIn.</p>
            <div className="contact-links">
              <a href={`mailto:${portfolio.email}`}><Mail size={18} /><span><small>Email</small>{portfolio.email}</span></a>
              <a href={portfolio.social.linkedin} target="_blank" rel="noopener noreferrer"><Users size={18} /><span><small>LinkedIn</small>Connect on LinkedIn</span></a>
              <a href={portfolio.social.github} target="_blank" rel="noopener noreferrer"><GitFork size={18} /><span><small>GitHub</small>View my repositories</span></a>
            </div>
          </motion.div>
          <motion.form className="contact-form" onSubmit={handleSubmit} noValidate {...reveal}>
            <div className="form-row">
              <label>Name<input name="name" value={values.name} onChange={handleChange} placeholder="Your name" aria-invalid={!!errors.name} /></label>
              <label>Email<input name="email" type="email" value={values.email} onChange={handleChange} placeholder="you@example.com" aria-invalid={!!errors.email} /></label>
            </div>
            {(errors.name || errors.email) && <div className="form-errors"><span>{errors.name}</span><span>{errors.email}</span></div>}
            <label>Subject<input name="subject" value={values.subject} onChange={handleChange} placeholder="What would you like to discuss?" aria-invalid={!!errors.subject} /></label>
            {errors.subject && <p className="field-error">{errors.subject}</p>}
            <label>Message<textarea name="message" rows="5" value={values.message} onChange={handleChange} placeholder="Write your message..." aria-invalid={!!errors.message} /></label>
            {errors.message && <p className="field-error">{errors.message}</p>}
            <button className="button primary submit-button" type="submit">Send Message <Mail size={17} /></button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container footer-content">
        <div><a className="brand footer-brand" href="#home"><span>SK</span></a><p>Shubham Kumar</p><small>Java Backend Developer</small></div>
        <div className="footer-social">
          <SocialLink href={portfolio.social.github} label="GitHub" icon={GitFork} />
          <SocialLink href={portfolio.social.linkedin} label="LinkedIn" icon={Users} />
          <SocialLink href={portfolio.social.leetcode} label="LeetCode" icon={Code2} />
        </div>
        <p className="copyright">© {new Date().getFullYear()} Shubham Kumar</p>
        <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
      </div>
    </footer>
  )
}

export default function App() {
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    document.documentElement.style.scrollBehavior = reduceMotion ? 'auto' : 'smooth'
  }, [reduceMotion])
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Skills /><Projects /><Education /><CodingProfiles /><Contact />
      </main>
      <Footer />
    </>
  )
}
