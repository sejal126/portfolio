import React from 'react'

export default function JobOffer() {
  return (
    <div className="offer-section">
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
          <li><span className="offer-check">✓</span> Working at a globally recognised ERP platform used by thousands</li>
          <li><span className="offer-check">✓</span> Continuing to grow in React and modern frontend ecosystems</li>
          <li><span className="offer-check">✓</span> Building UI that real users interact with every day</li>
          <li><span className="offer-check">✓</span> Collaborating with cross-functional teams on meaningful product work</li>
        </ul>
      </div>
    </div>
  )
}
