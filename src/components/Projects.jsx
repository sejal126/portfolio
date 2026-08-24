import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// Use BASE_URL which Vite sets correctly for both dev and prod
const BASE = import.meta.env.BASE_URL.endsWith('/') 
  ? import.meta.env.BASE_URL 
  : import.meta.env.BASE_URL + '/'

const projects = [
  {
    num: '01',
    title: 'AI Scam Detection',
    abbr: 'ASD',
    badge: ['Hackathon · Unstop', 'Public Safety'],
    desc: 'Real-time audio + text scam detection using Llama 3.3 70B via Groq and Whisper. Hybrid heuristic + LLM fallback ensures speed without sacrificing accuracy.',
    tags: ['FastAPI', 'Groq', 'Whisper', 'LLM', 'Python'],
    github: 'https://github.com/sanchi1905/AIforPublicDigitalSafety',
    image: 'scam_detection.png',
    reverse: false,
  },
  {
    num: '02',
    title: 'Plan_to_Bill ERP',
    abbr: 'PTB',
    badge: ['IIT Gandhinagar', 'Odoo-sponsored'],
    desc: 'Full-stack ERP platform for project management, billing, invoicing and role-based dashboards. Led the entire frontend. Resulted in a job offer from Odoo.',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/sejal126/plan-to-bill',
    image: 'plantobill.png',
    reverse: true,
  },
  {
    num: '03',
    title: 'Smart Product Pricing',
    abbr: 'SPP',
    badge: ['ML · Ensemble', 'Team Project'],
    desc: 'LightGBM, XGBoost and CatBoost ensemble with Optuna tuning. SMAPE improved from 61.02 → 59.83. Batched training gave 5–10× speedup over baseline.',
    tags: ['LightGBM', 'XGBoost', 'CatBoost', 'Optuna'],
    github: 'https://github.com/sejal126/smart-product-pricing',
    image: 'smart_product_pricing.png',
    reverse: false,
  },
  {
    num: '04',
    title: 'Olist E-Commerce Analytics',
    abbr: 'OEC',
    badge: ['Data Analytics', 'PostgreSQL'],
    desc: '6-table PostgreSQL schema modelling Brazilian e-commerce. 5 SQL analyses on revenue, delivery, category performance and review correlation. Power BI dark dashboard.',
    tags: ['PostgreSQL', 'Power BI', 'SQL', 'EDA'],
    github: 'https://github.com/sejal126/olist-ecommerce-analytics',
    image: null,
    reverse: true,
  },
  {
    num: '05',
    title: 'Expense Management',
    abbr: 'EXP',
    badge: ['Full Stack', 'PostgreSQL'],
    desc: 'Multi-currency expense tracking with OCR receipt scanning, configurable approval workflows and role-based access for Admin, Manager and Employee.',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/sejal126/expense-management',
    image: 'expense_management.png',
    reverse: false,
  },
  {
    num: '06',
    title: 'Food Donation Platform',
    abbr: 'FDP',
    badge: ['Social Impact', 'MERN'],
    desc: 'Connects donors, NGOs, and recipients. Campaign management, pickup scheduling, JWT authentication with role-gated routes.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/sejal126/food-donation-platform',
    image: 'fooddonation.png',
    reverse: true,
  },
  {
    num: '07',
    title: 'Finance Tracker',
    abbr: 'FIN',
    badge: ['Full Stack', 'React'],
    desc: 'Personal finance tracking application to monitor income, expenses and savings. Clean dashboard with category breakdowns and trend visualisation.',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/sejal126/finance-tracker',
    image: 'finance_tracker.png',
    reverse: false,
  },
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const items = ref.current.querySelectorAll('.project-item')
    items.forEach((el) => {
      const isReverse = el.classList.contains('reverse')
      gsap.fromTo(el,
        { x: isReverse ? 60 : -60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' } })

      const children = el.querySelectorAll('.project-num, .project-badge-row, .project-title-big, .project-desc, .project-tags, .project-links')
      gsap.fromTo(children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%' } })
    })
  }, [])

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="section-marker">Work</div>
      <h2 className="section-heading">
        Selected <span className="outline">Projects</span>
      </h2>

      <div className="projects-wrap">
        {projects.map(p => (
          <div key={p.num} className={`project-item ${p.reverse ? 'reverse' : ''}`}>
            <div className="project-visual">
              {p.image ? (
                <img
                  src={`${BASE}images/${p.image}`}
                  alt={p.title}
                />
              ) : (
                <div className="project-visual-inner">{p.abbr}</div>
              )}
            </div>
            <div className="project-body">
              <div className="project-num">{p.num}</div>
              <div className="project-badge-row">
                {p.badge.map(b => <span key={b} className="p-badge">{b}</span>)}
              </div>
              <div className="project-title-big">{p.title}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="p-tag">{t}</span>)}
              </div>
              <div className="project-links">
                <a href={p.github} target="_blank" rel="noreferrer" className="p-link">
                  GitHub <span className="p-link-arrow">↗</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
