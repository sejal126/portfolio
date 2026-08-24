import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function JobOffer() {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(ref.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' } })
    gsap.fromTo(
      ref.current.querySelectorAll('li'),
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
    )
  }, [])

  return (
    <div className="offer-section" ref={ref}>
      <div className="offer-badge">
        <span className="offer-badge-dot" />
        <span className="offer-badge-text">Offer Received</span>
      </div>
      <div className="offer-position">Web Designer</div>
      <div className="offer-company">Odoo · Full-time</div>
      <div className="offer-date">2026</div>
      <p className="offer-desc">
        Selected by Odoo following the IIT Gandhinagar hackathon. Recognition for
        frontend leadership on Plan_to_Bill — a production-grade ERP platform built
        under competition pressure.
      </p>
      <div className="offer-highlights">
        <h4>What excites me</h4>
        <ul>
          <li><span className="offer-check">✓</span>Working at a globally recognised ERP platform used by thousands</li>
          <li><span className="offer-check">✓</span>Continuing to grow in React and modern frontend ecosystems</li>
          <li><span className="offer-check">✓</span>Building UI that real users interact with every day</li>
          <li><span className="offer-check">✓</span>Collaborating with cross-functional teams on meaningful product work</li>
        </ul>
      </div>
    </div>
  )
}
