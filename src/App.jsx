import { useEffect, useRef, useState } from 'react'
import { profileLinks, projects, skillGroups, socialLinks } from './data/portfolio.js'
import Icon from './components/Icon.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import ContactForm from './components/ContactForm.jsx'
import profileImage from './assets/profile.jfif'
import './App.css'

const introduction = [
  'I am a Bachelor of Science in Computer Science student at City College of Angeles with a strong interest in web development and software development. I have experience working with technologies such as PHP, Laravel, JavaScript, and React. I am also familiar with database management using MySQL and PostgreSQL.',
  'Aside from web development, I have basic knowledge of Microsoft Excel, Power BI, and Python, particularly in data cleaning, data organization, and basic data visualization.',
  'I am eager to expand my technical knowledge, learn new technologies, and gain practical experience in a professional working environment.',
]

const heroIntroduction =
  "Hi, I'm Yves Torres, a Computer Science student passionate about building web applications and learning modern development technologies. I enjoy working with backend and frontend technologies and continuously improving my programming skills. I'm currently looking for opportunities to gain practical experience and grow as a developer."

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function HeroArtwork() {
  return (
    <div className="hero-art">
      <div className="art-orbit art-orbit-outer" />
      <div className="art-orbit art-orbit-inner" />
      <span className="orbit-dot orbit-dot-top" />
      <span className="orbit-dot orbit-dot-bottom" />
      <div className="hero-photo-frame">
        <img
          className="hero-photo"
          src={profileImage}
          alt="Yves D. Torres - Profile Photo"
        />
      </div>
      <div className="code-card">
        <div className="code-card-bar">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="code-card-label">a little about me</span>
          <span className="code-card-status">
            <span /> ready
          </span>
        </div>
        <div className="code-card-body">
          <div className="code-line"><span>01</span><code><i>const</i> developer = {'{'}</code></div>
          <div className="code-line"><span>02</span><code>&nbsp;&nbsp;name: <b>&apos;Yves Torres&apos;</b>,</code></div>
          <div className="code-line"><span>03</span><code>&nbsp;&nbsp;studying: <b>&apos;Computer Science&apos;</b>,</code></div>
          <div className="code-line"><span>04</span><code>&nbsp;&nbsp;building: [</code></div>
          <div className="code-line"><span>05</span><code>&nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;thoughtful software&apos;</b></code></div>
          <div className="code-line"><span>06</span><code>&nbsp;&nbsp;],</code></div>
          <div className="code-line"><span>07</span><code>&nbsp;&nbsp;curiosity: <em>Infinity</em></code></div>
          <div className="code-line"><span>08</span><code>{'}'}</code></div>
        </div>
        <div className="code-card-foot">
          <span><span className="live-dot" /> Open to what&apos;s next</span>
          <span>PH · 15°08&apos;N</span>
        </div>
      </div>
      <div className="art-caption">
        <span className="art-caption-mark">YT</span>
        <span>Curious by nature.<br /><strong>Building with intention.</strong></span>
      </div>
      <div className="art-chip"><span>✳</span> Learn. Build. Repeat.</div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="availability"><span /> BS Computer Science Student <span className="availability-divider">·</span> Aspiring Web Developer</div>
        <p className="hero-kicker">Hello, I&apos;m</p>
        <h1 id="hero-title">Yves D.<br /><span>Torres.</span></h1>
        <p className="hero-role">BS Computer Science Student | Aspiring Web Developer</p>
        <p className="hero-description">{heroIntroduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects <Icon name="arrow-up-right" />
          </a>
          <a className="button button-quiet" href="#contact">Contact Me <Icon name="arrow-down" /></a>
        </div>
        <div className="hero-socials" aria-label="Social links">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
              aria-label={link.label}
            >
              <Icon name={link.icon} />
            </a>
          ))}
          <span className="hero-social-caption">Find me on GitHub</span>
        </div>
      </div>
      <HeroArtwork />
      <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
    </section>
  )
}

function About() {
  return (
    <section className="about section-shell section-space" id="about">
      <div className="about-intro">
        <SectionHeading eyebrow="A bit about me" title="Learning by making." />
        {introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <a className="text-link" href="#education">A little more about my journey <Icon name="arrow-right" /></a>
      </div>
      <div className="about-note">
        <span className="about-note-index">01 / THE APPROACH</span>
        <div className="about-note-icon" aria-hidden="true"><Icon name="code" /></div>
        <h3>Practical, curious,<br />always improving.</h3>
        <p>From application development to the hardware it runs on, I like understanding how the pieces fit together.</p>
        <span className="about-note-decoration" aria-hidden="true">Y.</span>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section-shell section-space skills-section" id="skills">
      <SectionHeading
        eyebrow="The toolkit"
        title="Skills I work with."
        description="A growing set of tools and practical interests I'm developing through my studies and projects."
      />
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-top">
              <span className="skill-card-index">0{index + 1}</span>
              <Icon name={group.icon} />
            </div>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                typeof skill === 'string'
                  ? <li key={skill}>{skill}</li>
                  : (
                    <li className="skill-detail" key={skill.name}>
                      <strong>{skill.name}</strong>
                      <span>{skill.description}</span>
                    </li>
                  )
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [detailsOpen, setDetailsOpen] = useState(false)

  function openGallery(index = 0) {
    setGalleryIndex(index)
    setGalleryOpen(true)
  }

  return (
    <>
      <article className={`project-card project-card-${index + 1}${project.gallery ? ' project-card-with-gallery' : ''}`}>
        <div className={`project-preview${project.thumbnail ? ' project-preview-screenshot' : ''}`}>
          {project.thumbnail ? (
            <button
              className="project-screenshot-button"
              type="button"
              aria-label={`View screens for ${project.title}`}
              onClick={() => openGallery(0)}
            >
              <img src={project.thumbnail} alt={project.gallery[0].alt} />
              <span className="project-screenshot-hint">View Screens <Icon name="arrow-up-right" size={14} /></span>
            </button>
          ) : (
            <>
              <div className="preview-window">
                <div className="preview-toolbar"><span /><span /><span /><i /></div>
                <div className="preview-content">
                  <span className="preview-sidebar" />
                  <div className="preview-main">
                    <span className="preview-heading" />
                    <span className="preview-subheading" />
                    <div className="preview-panels"><span /><span /></div>
                    <span className="preview-row" />
                    <span className="preview-row preview-row-short" />
                  </div>
                </div>
              </div>
              <span className="preview-label">{project.previewLabel}</span>
            </>
          )}
        </div>
        <div className="project-details">
          <div className="project-heading-row">
            <span className="project-number">0{index + 1} / {project.category ? project.previewLabel : 'FEATURED PROJECT'}</span>
            {project.category && <span className="project-category">{project.category}</span>}
          </div>
          <h3>{project.title}</h3>
          {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
          <p>{project.description}</p>
          {project.features && (
            <div className="project-features">
              <h4>Key features</h4>
              <ul>
                {project.features.map((feature) => {
                  if (typeof feature === 'string') {
                    return <li key={feature}>{feature}</li>
                  }

                  return (
                    <li className="project-feature-with-icon" key={feature.title}>
                      <span className="project-feature-icon"><Icon name={feature.icon} size={13} /></span>
                      <span>
                        <strong>{feature.title}</strong>
                        <small>{feature.description}</small>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          {project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Technologies used">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          )}
          <div className="project-links">
            <button className="text-link project-details-button" type="button" onClick={() => setDetailsOpen(true)}>
              View Details <Icon name="arrow-up-right" />
            </button>
            {project.gallery && (
              <button className="text-link project-gallery-button" type="button" onClick={() => openGallery(0)}>
                View Screens <Icon name="arrow-up-right" />
              </button>
            )}
            {project.repository ? (
              <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
                View repository <Icon name="arrow-up-right" />
              </a>
            ) : null}
            {project.demo && (
              <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
                Live demo <Icon name="arrow-up-right" />
              </a>
            )}
          </div>
        </div>
      </article>
      {galleryOpen && (
        <ProjectGalleryDialog
          project={project}
          activeIndex={galleryIndex}
          onChange={setGalleryIndex}
          onClose={() => setGalleryOpen(false)}
        />
      )}
      {detailsOpen && (
        <ProjectDetailsDialog
          project={project}
          onClose={() => setDetailsOpen(false)}
          onViewScreens={() => {
            setDetailsOpen(false)
            setGalleryIndex(0)
            setGalleryOpen(true)
          }}
        />
      )}
    </>
  )
}

function ProjectDetailsDialog({ project, onClose, onViewScreens }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const bodyOverflow = document.body.style.overflow
    const documentOverflow = document.documentElement.style.overflow

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = documentOverflow
    }
  }, [])

  function closeOnBackdrop(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close()
    }
  }

  return (
    <dialog
      className="project-details-dialog"
      ref={dialogRef}
      aria-labelledby="project-details-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        dialogRef.current.close()
      }}
      onClick={closeOnBackdrop}
    >
      <div className="project-details-panel">
        <header className="project-details-header">
          <div>
            <span className="eyebrow">Project details</span>
            <h2 id="project-details-title">{project.title}</h2>
          </div>
          <button
            className="project-details-close"
            type="button"
            aria-label="Close project details"
            onClick={() => dialogRef.current.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="project-details-content">
          <section>
            <h3>Project overview</h3>
            <p>{project.overview || project.description}</p>
          </section>
          {project.objectives && (
            <section>
              <h3>Main objectives</h3>
              <ul>
                {project.objectives.map((objective) => <li key={objective}>{objective}</li>)}
              </ul>
            </section>
          )}
          {project.contributions && (
            <section>
              <h3>My development contributions</h3>
              <p>{project.contributions}</p>
            </section>
          )}
          <section>
            <h3>Key features</h3>
            <ul>
              {project.features.map((feature) => (
                <li key={typeof feature === 'string' ? feature : feature.title}>
                  {typeof feature === 'string' ? feature : `${feature.title} — ${feature.description}`}
                </li>
              ))}
            </ul>
          </section>
          {project.technologies.length > 0 && (
            <section>
              <h3>Technologies used</h3>
              <ul className="project-tags">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </section>
          )}
        </div>
        <footer className="project-details-footer">
          {project.gallery && (
            <button className="button button-quiet" type="button" onClick={onViewScreens}>
              View Screens <Icon name="arrow-up-right" />
            </button>
          )}
          {project.repository && (
            <a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer">
              GitHub Repository <Icon name="arrow-up-right" />
            </a>
          )}
          {project.demo && (
            <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">
              Live Demo <Icon name="arrow-up-right" />
            </a>
          )}
        </footer>
      </div>
    </dialog>
  )
}

function ProjectGalleryDialog({ project, activeIndex, onChange, onClose }) {
  const dialogRef = useRef(null)
  const currentImage = project.gallery[activeIndex]
  const previousIndex = (activeIndex - 1 + project.gallery.length) % project.gallery.length
  const nextIndex = (activeIndex + 1) % project.gallery.length

  useEffect(() => {
    const dialog = dialogRef.current
    const bodyOverflow = document.body.style.overflow
    const documentOverflow = document.documentElement.style.overflow

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = bodyOverflow
      document.documentElement.style.overflow = documentOverflow
    }
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      onChange(previousIndex)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      onChange(nextIndex)
    } else if (event.key === 'Escape') {
      event.preventDefault()
      dialogRef.current.close()
    }
  }

  function closeOnBackdrop(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close()
    }
  }

  return (
    <dialog
      className="project-gallery-dialog"
      ref={dialogRef}
      aria-labelledby="project-gallery-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        dialogRef.current.close()
      }}
      onClick={closeOnBackdrop}
      onKeyDown={handleKeyDown}
    >
      <div className="project-gallery-panel">
        <header className="project-gallery-header">
          <div>
            <span className="eyebrow">Project screenshot gallery</span>
            <h2 id="project-gallery-title">{project.title}</h2>
          </div>
          <button
            className="project-gallery-close"
            type="button"
            aria-label="Close screenshot gallery"
            onClick={() => dialogRef.current.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="project-gallery-stage">
          <button
            className="project-gallery-arrow project-gallery-previous"
            type="button"
            aria-label={`Previous screenshot: ${project.gallery[previousIndex].title}`}
            onClick={() => onChange(previousIndex)}
          >
            <Icon name="arrow-right" />
          </button>
          <figure className="project-gallery-figure">
            <img src={currentImage.src} alt={currentImage.alt} />
            <figcaption>{currentImage.title}</figcaption>
          </figure>
          <button
            className="project-gallery-arrow"
            type="button"
            aria-label={`Next screenshot: ${project.gallery[nextIndex].title}`}
            onClick={() => onChange(nextIndex)}
          >
            <Icon name="arrow-right" />
          </button>
        </div>
        <div className="project-gallery-footer">
          <span className="project-gallery-count">
            {String(activeIndex + 1).padStart(2, '0')} / {String(project.gallery.length).padStart(2, '0')} · {currentImage.title}
          </span>
          <div className="project-gallery-thumbnails" aria-label="Choose a screenshot">
            {project.gallery.map((image, index) => (
              <button
                className={`project-gallery-thumbnail${index === activeIndex ? ' project-gallery-thumbnail-active' : ''}`}
                key={image.src}
                type="button"
                aria-label={`Show ${image.title} screenshot`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => onChange(index)}
              >
                <img src={image.src} alt="" />
                <span>{image.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  )
}

function Projects() {
  return (
    <section className="projects-section section-space" id="projects">
      <div className="section-shell">
        <div className="projects-heading">
          <SectionHeading
            eyebrow="Selected work"
            title="Ideas, made practical."
            description="Projects focused on developing practical software solutions through web and mobile application development."
          />
          <span className="projects-count"><span /> {String(projects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="education-section section-shell section-space" id="education">
      <SectionHeading eyebrow="Where it started" title="The learning continues." />
      <article className="education-card">
        <div className="education-icon" aria-hidden="true"><Icon name="graduation" /></div>
        <div>
          <span className="education-label">CURRENTLY STUDYING</span>
          <h3>Bachelor of Science in Computer Science</h3>
          <p>City College of Angeles</p>
        </div>
        <span className="education-location"><Icon name="map-pin" /> Angeles, Philippines</span>
      </article>
    </section>
  )
}

function Resume() {
  const resumePath = `${import.meta.env.BASE_URL}Yves-Torres-Resume.pdf`

  return (
    <section className="resume-section section-shell section-space" id="resume">
      <div className="resume-card">
        <div className="resume-copy">
          <span className="eyebrow">Resume</span>
          <h2>Interested in my experience and skills?</h2>
          <p>Download a PDF copy of my resume for a detailed overview of my education and technical background.</p>
        </div>
        <a
          className="button button-primary"
          href={resumePath}
          download="Yves-Torres-Resume.pdf"
          aria-label="Download Yves Torres resume PDF"
        >
          Download Resume <Icon name="arrow-down" />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-inner">
        <div className="contact-copy">
          <span className="eyebrow">Have something in mind?</span>
          <h2>Let&apos;s make<br /><span>something useful.</span></h2>
          <p>I&apos;m always glad to connect, learn about a new idea, or talk about building better software.</p>
          <div className="contact-cards">
            <a className="contact-card" href={profileLinks.github} target="_blank" rel="noreferrer">
              <span className="contact-card-icon"><Icon name="github" /></span>
              <span className="contact-card-text">
                <span>THE BEST WAY TO FIND ME</span>
                <strong>Say hello on GitHub</strong>
                <span>{profileLinks.github.replace('https://', '')}</span>
              </span>
              <span className="contact-arrow"><Icon name="arrow-up-right" /></span>
            </a>
            <a className="contact-card" href={`mailto:${profileLinks.email}`}>
              <span className="contact-card-icon"><Icon name="mail" /></span>
              <span className="contact-card-text">
                <span>EMAIL ME DIRECTLY</span>
                <strong>Send me an email</strong>
                <span>{profileLinks.email}</span>
              </span>
              <span className="contact-arrow"><Icon name="arrow-up-right" /></span>
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="footer-brand" href="#home" aria-label="Yves Torres, back to top"><span>Y.</span> Yves Torres</a>
        <span>Designed &amp; built with care<span className="footer-heart"> · </span>© {new Date().getFullYear()} Yves D. Torres</span>
        <a className="back-to-top" href="#home">Back to top <Icon name="arrow-up" /></a>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      '#about, #skills, #projects, #education, #contact',
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('reveal-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8%' },
    )

    targets.forEach((target) => {
      target.classList.add('reveal')
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <div className="section-rule" />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
