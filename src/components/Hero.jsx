import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import ResumeDownload from './ResumeDownload'

export default function Hero() {
  const tagRef      = useRef(null)
  const name1Ref    = useRef(null)
  const name2Ref    = useRef(null)
  const subtitleRef = useRef(null)
  const bottomRef   = useRef(null)
  const glowRef     = useRef(null)

  useEffect(() => {
    // Glow pulse
    gsap.to(glowRef.current, {
      scale: 1.15, opacity: 0.12, duration: 4,
      ease: 'sine.inOut', repeat: -1, yoyo: true
    })

    const tl = gsap.timeline({ delay: 0.1 })
    tl.to(tagRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .to(name1Ref.current,
        { y: '0%', duration: 1.0, ease: 'power4.out' }, '-=0.3')
      .to(name2Ref.current,
        { y: '0%', duration: 1.0, ease: 'power4.out' }, '-=0.75')
      .to(subtitleRef.current,
        { y: '0%', opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .to(bottomRef.current,
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')

    return () => tl.kill()
  }, [])

  return (
    <section className="hero" aria-label="Hero">
      <div ref={glowRef} className="hero-bg-glow hero-glow-1" />
      <div className="hero-bg-glow hero-glow-2" />

      <div ref={tagRef} className="hero-tag" style={{ opacity: 0, transform: 'translateY(10px)' }}>
        <span />
        MCA · AI/ML · Dehradun, India
      </div>

      <div>
        <div className="hero-name-wrap">
          <span ref={name1Ref} className="hero-name filled">SAJAL</span>
        </div>
        <div className="hero-name-wrap">
          <span ref={name2Ref} className="hero-name">RATHI</span>
        </div>
      </div>

      <div className="hero-subtitle-wrap" style={{ marginTop: 20 }}>
        <span ref={subtitleRef} className="hero-subtitle" style={{ opacity: 0 }}>
          Building <em>AI systems</em>, data pipelines &amp; clean interfaces
        </span>
      </div>

      <div ref={bottomRef} className="hero-bottom" style={{ opacity: 0, transform: 'translateY(16px)' }}>
        <div>
          <p className="hero-desc">
            MCA graduate specialised in AI/ML. I turn raw models and messy data into
            things people can actually use — from scam detection LLMs to ERP platforms.
          </p>
          <div className="hero-stats-row">
            <div className="hero-stat">
              <span className="hero-stat-n">6+</span>
              <span className="hero-stat-l">Projects</span>
            </div>
            <div className="hero-stat-div" />
            <div className="hero-stat">
              <span className="hero-stat-n">50+</span>
              <span className="hero-stat-l">LeetCode</span>
            </div>
            <div className="hero-stat-div" />
            <div className="hero-stat">
              <span className="hero-stat-n">2</span>
              <span className="hero-stat-l">Internships</span>
            </div>
            <div className="hero-stat-div" />
            <div className="hero-stat">
              <span className="hero-stat-n">7.8</span>
              <span className="hero-stat-l">CGPA</span>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <div className="hero-cta-row">
            <a href="#projects" className="btn-primary">View work ↓</a>
            <ResumeDownload />
          </div>
          <div className="hero-scroll-hint">scroll</div>
        </div>
      </div>
    </section>
  )
}
