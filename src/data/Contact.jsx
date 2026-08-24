import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const links = [
  { label: 'sajalrathi457@gmail.com', href: 'mailto:sajalrathi457@gmail.com', icon: '→' },
  { label: '+91 7060324461',           href: 'tel:+917060324461',              icon: '→' },
  { label: 'github.com/sejal126',      href: 'https://github.com/sejal126',              external: true, icon: '↗' },
  { label: 'linkedin.com/in/sajalrathi126', href: 'https://linkedin.com/in/sajalrathi126', external: true, icon: '↗' },
  { label: 'LeetCode — 50+ solved',    href: 'https://leetcode.com/u/sejalrathi126',      external: true, icon: '↗' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current.querySelectorAll('.contact-link-item, .form-group, .form-submit'),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' } }
    )
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    setStatus('sending')
    try {
      const res = await fetch(form.action, {
        method: 'POST', body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
      setStatus(res.ok ? 'success' : 'error')
      if (res.ok) form.reset()
    } catch { setStatus('error') }
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="section-marker">Contact</div>
      <h2 className="section-heading">
        Let's <span className="outline">connect</span>
      </h2>

      <div className="contact-inner">
        <div>
          <div className="contact-big-text">
            Open to<br />
            <span className="outline">opportunities</span>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: 'var(--fs-2)', lineHeight: 1.65, marginBottom: 24 }}>
            Actively looking for AI/ML, data analytics, frontend and project management roles.
            Dehradun-based, open to remote and relocation.
          </p>
          <div className="contact-links">
            {links.map(l => (
              <a key={l.href} href={l.href} className="contact-link-item"
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span style={{ color: 'var(--accent)', fontWeight: 500, fontSize: 18, lineHeight: 1 }}>{l.icon}</span>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" action="https://formspree.io/f/your-form-id" method="POST" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Your email</label>
            <input name="email" type="email" required className="form-input" placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea name="message" rows={5} required className="form-input"
              placeholder="Tell me about the role or project..."
              style={{ resize: 'vertical' }} />
          </div>
          <button type="submit" className="form-submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message →'}
          </button>
          {status === 'success' && <p style={{ color: 'var(--success)', fontSize: 'var(--fs-1)', marginTop: 8 }}>Message sent — I'll get back to you soon.</p>}
          {status === 'error'   && <p style={{ color: '#e05252',       fontSize: 'var(--fs-1)', marginTop: 8 }}>Something went wrong — email me directly.</p>}
        </form>
      </div>
    </section>
  )
}
