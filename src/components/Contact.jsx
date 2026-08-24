import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const links = [
  { label: 'sajalrathi457@gmail.com', href: 'mailto:sajalrathi457@gmail.com' },
  { label: '+91 7060324461',           href: 'tel:+917060324461' },
  { label: 'github.com/sejal126',      href: 'https://github.com/sejal126',             external: true },
  { label: 'linkedin.com/in/sajalrathi126', href: 'https://linkedin.com/in/sajalrathi126', external: true },
  { label: 'LeetCode — 50+ solved',    href: 'https://leetcode.com/u/sejalrathi126',     external: true },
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
      <div className="section-marker">Get in touch</div>
      <h2 className="section-heading" style={{ maxWidth: 800 }}>
        Let's Create Something <span className="outline">Extraordinary</span>
      </h2>
      <p style={{ color: 'var(--text-dim)', fontSize: 'var(--fs-2)', lineHeight: 1.65, marginBottom: 56, maxWidth: 480 }}>
        Have a role or project in mind? I'd love to hear about it. Let's build something meaningful together.
      </p>

      <div className="contact-inner">
        <div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 'var(--fs-0)', fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Contact Details</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)', flexShrink: 0 }} />
              <span style={{ fontSize: 'var(--fs-1)', color: 'var(--success)', fontWeight: 500 }}>Open to opportunities</span>
            </div>
            <div style={{ fontSize: 'var(--fs-1)', color: 'var(--muted)', marginBottom: 24 }}>
              Dehradun, Uttarakhand · Remote friendly · Open to relocation
            </div>
          </div>
          <div className="contact-links">
            {links.map(l => (
              <a key={l.href} href={l.href} className="contact-link-item"
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span style={{ color: 'var(--accent)', fontWeight: 500 }}>→</span>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" action="https://formspree.io/f/xnpakjgw" method="POST" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Your name</label>
            <input name="name" type="text" required className="form-input" placeholder="John Smith" />
          </div>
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
          {status === 'error'   && <p style={{ color: '#e05252', fontSize: 'var(--fs-1)', marginTop: 8 }}>Something went wrong — email me directly.</p>}
        </form>
      </div>
    </section>
  )
}
