import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const skills = [
  { label: 'AI / ML',    chips: ['Python','LightGBM','XGBoost','CatBoost','Optuna','Groq API','Whisper','FastAPI','Llama 3.3 70B'] },
  { label: 'Data',       chips: ['PostgreSQL','Power BI','SQL','Pandas','NumPy','EDA','Matplotlib'] },
  { label: 'Frontend',   chips: ['React','Node.js','Express','JavaScript','HTML/CSS','Framer Motion','Figma'] },
]

const certs = [
  { name: 'Google Project Management Certificate', org: 'Coursera', status: 'In Progress · since June 2026', color: '#10b981' },
  { name: 'Oracle Data Science Professional',     org: 'Oracle',   status: 'Completed',                    color: '#6366f1' },
  { name: 'Google Data Analytics Certificate',    org: 'Coursera', status: 'In Progress · ~50% complete',  color: '#06b6d4' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    // Cards stagger in
    gsap.fromTo(
      ref.current.querySelectorAll('.about-card'),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' } }
    )
    // Skill groups stagger
    gsap.fromTo(
      ref.current.querySelectorAll('.skill-group'),
      { y: 40, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current.querySelector('.skills-wrap'), start: 'top 82%' } }
    )
    // Cert items
    gsap.fromTo(
      ref.current.querySelectorAll('.cert-item'),
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current.querySelector('.certs-wrap'), start: 'top 85%' } }
    )
  }, [])

  return (
    <section className="section" id="about" ref={ref}>
      <div className="section-marker">About</div>
      <h2 className="section-heading">Who I am</h2>

      <div className="about-grid">
        <div className="about-card">
          <div className="about-card-title">What I build</div>
          <p>
            Intelligent systems end-to-end — LLM pipelines, data dashboards, full-stack apps.
            I've shipped real-time scam detection with Llama 3.3, led frontend at an IIT Gandhinagar
            hackathon that landed an Odoo offer, and built ML pricing models that moved actual metrics.
          </p>
        </div>
        <div className="about-card">
          <div className="about-card-title">How I work</div>
          <p>
            Hands-on, honest about tradeoffs, and naturally cross-functional. I've coordinated
            teams under hackathon pressure, worked with real data in internships, and figured things
            out from scratch on independent projects. I don't overclaim.
          </p>
        </div>
      </div>

      {/* Certifications */}
      <div className="certs-wrap" style={{ marginTop: 48 }}>
        <div className="section-marker" style={{ marginBottom: 20 }}>Certifications</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {certs.map(c => (
            <div key={c.name} className="cert-item" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: 'var(--card)', border: '1px solid var(--card-border)',
              borderRadius: 10, padding: '14px 20px',
            }}>
              <div>
                <div style={{ fontSize: 'var(--fs-2)', color: 'var(--text)', fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 'var(--fs-0)', color: 'var(--muted)', marginTop: 3 }}>{c.org}</div>
              </div>
              <span style={{
                fontSize: 'var(--fs-0)', padding: '3px 10px', borderRadius: 999,
                background: `${c.color}18`, border: `1px solid ${c.color}40`,
                color: c.color, fontWeight: 500, whiteSpace: 'nowrap', marginLeft: 16,
              }}>{c.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="skills-wrap" style={{ marginTop: 48 }}>
        <div className="section-marker" style={{ marginBottom: 20 }}>Skills</div>
        <div className="skills-groups">
          {skills.map(g => (
            <div key={g.label} className="skill-group">
              <div className="skill-group-name">{g.label}</div>
              <div className="skill-chips">
                {g.chips.map(c => <span key={c} className="chip">{c}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
