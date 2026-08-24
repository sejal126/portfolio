import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    year: 'Jun – Aug 2025',
    type: 'INTERNSHIP',
    role: 'Data Analytics Intern',
    company: 'Labmentix',
    desc: 'Analysed Uber ride request data using Python and SQL — identified demand-supply gaps across time slots and city zones. Built Power BI dashboards for Dubai real estate market analysis. Queried an 11-table iTunes music store database to surface top-selling genres and customer patterns.',
    tags: ['Python', 'SQL', 'Power BI', 'EDA'],
  },
  {
    year: '2026',
    type: 'FREELANCE',
    role: 'Data Annotator',
    company: 'Biz-Tech Analytics',
    desc: 'Labelled and quality-checked training datasets for supervised ML models across text, image and audio formats. Maintained annotation consistency standards, directly contributing to model training data quality.',
    tags: ['Data Annotation', 'Quality Assurance', 'ML Datasets'],
  },
  {
    year: '2025',
    type: 'HACKATHON',
    role: 'Frontend Lead & Cross-Team Coordinator',
    company: 'Odoo · IIT Gandhinagar',
    desc: 'Led frontend development of Plan_to_Bill ERP under a 24-hour deadline. Coordinated a 4-person cross-functional team across frontend, backend and R&D. Translated Odoo\'s problem statement into a scoped, deliverable build — resulted in a job offer from the sponsoring company.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Team Lead'],
  },
  {
    year: '2026',
    type: 'HACKATHON',
    role: 'AI Engineer',
    company: 'Unstop · Public Digital Safety',
    desc: 'Built a hybrid AI pipeline for real-time financial scam detection using Llama 3.3 70B via Groq. Integrated Whisper for audio transcription. Implemented heuristic fallback logic for graceful degradation when LLM is unavailable.',
    tags: ['FastAPI', 'Groq', 'Whisper', 'LLM'],
  },
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.querySelectorAll('.exp-item').forEach((el, i) => {
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: i * 0.1,
          scrollTrigger: { trigger: el, start: 'top 85%' } })
    })
  }, [])

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="section-marker">Experience</div>
      <h2 className="section-heading">
        Where I've <span className="outline">Been</span>
      </h2>
      <p style={{ color: 'var(--text-dim)', fontSize: 'var(--fs-2)', marginBottom: 48, maxWidth: 480, lineHeight: 1.6 }}>
        My journey through internships, hackathons and independent projects.
      </p>

      <div className="exp-list">
        {experiences.map((e, i) => (
          <div key={i} className="exp-item">
            <div className="exp-left">
              <div className="exp-year">{e.year}</div>
              <div className="exp-type">{e.type}</div>
            </div>
            <div className="exp-line">
              <div className="exp-dot" />
            </div>
            <div className="exp-right">
              <div className="exp-role">{e.role}</div>
              <div className="exp-company">{e.company}</div>
              <p className="exp-desc">{e.desc}</p>
              <div className="exp-tags">
                {e.tags.map(t => <span key={t} className="p-tag">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
