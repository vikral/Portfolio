import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import ScrollProgress from '../components/ScrollProgress.jsx'
import { usePageMeta } from '../hooks/usePageMeta.js'

export default function CaseStudy({ study }) {
  usePageMeta(study)

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [study.path])

  return (
    <>
      <ScrollProgress />
      <header className="case-study-header">
        <nav aria-label="Case study navigation">
          <Link className="case-study-back" to="/#work">← Selected work</Link>
          <span className="case-study-header-title">{study.name}</span>
          <Link className="case-study-hire" to="/#contact">Hire Me</Link>
        </nav>
      </header>
      <main className="case-study">
        <header className="case-study-hero">
          {study.watermark && <span className="case-study-watermark" aria-hidden="true">{study.watermark}</span>}
          <div className="case-study-inner case-study-intro">
            <div>
              <p className="case-study-label">{study.category}</p>
              <h1>{study.heading[0]}{study.heading[1] && <><br /> <em>{study.heading[1]}</em></>}</h1>
              <p className="case-study-deck">{study.summary}</p>
            </div>
            {study.facts?.length > 0 && (
              <dl className="case-study-facts">
                {study.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            )}
          </div>
        </header>
        <nav className="case-study-inner case-study-contents" aria-label="On this page">
          <ul>{study.sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <article className="case-study-inner case-study-body">
          {study.sections.map((section) => <StudySection key={section.id} section={section} />)}
          <div className="case-study-cta">
            <p>Have a project in mind?</p>
            <Link to="/#contact">Get in touch ↗</Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

function StudySection({ section }) {
  const { id, label, heading, paragraphs, steps, entries, links } = section
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className={steps || entries ? 'case-study-wide' : undefined}>
      <p className="case-study-label">{label}</p>
      <h2 id={headingId}>{heading}</h2>
      {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {steps?.map(({ title, question, description, link }, index) => (
        <details key={title} open={index === 0}>
          <summary><span className="case-study-step" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</summary>
          <div className="case-study-step-content">
            {question && <p><strong>{question}</strong></p>}
            <p>{description}</p>
            {link && <a href={link.url}>{link.label} ↗</a>}
          </div>
        </details>
      ))}
      {entries && (
        <ul className="case-study-entries">
          {entries.map(({ title, description }) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ul>
      )}
      {links && (
        <ul className="case-study-links">
          {links.map(({ label, url }) => <li key={url}><a href={url}>{label} ↗</a></li>)}
        </ul>
      )}
    </section>
  )
}
