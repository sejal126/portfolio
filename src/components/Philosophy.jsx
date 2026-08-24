import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function Philosophy() {
  const sectionRef = useRef(null)
  const labelRef   = useRef(null)
  const textRef    = useRef(null)
  const handsRef   = useRef(null)

  useEffect(() => {
    gsap.fromTo(labelRef.current,
      { y: 80, opacity: 0, skewY: 2 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }})

    gsap.fromTo(textRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.3,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }})

    gsap.to(handsRef.current, {
      y: -60, ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom', end: 'bottom top',
        scrub: true,
      }
    })
  }, [])

  return (
    <section ref={sectionRef} style={{
      position: 'relative',
      overflow: 'hidden',
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '120px 40px',
      background: 'linear-gradient(135deg, #0a0612 0%, #12081e 50%, #060b14 100%)',
    }}>
      {/* Hands image with parallax */}
      <img
        ref={handsRef}
        src="/images/creation_hands.jpg"
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '115%',
          objectFit: 'cover',
          objectPosition: 'center 40%',
          opacity: 0.15,
          filter: 'grayscale(20%) brightness(0.8)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Gradient overlay so text is readable */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to right, rgba(10,6,18,0.7) 0%, rgba(10,6,18,0.3) 50%, rgba(10,6,18,0.7) 100%)',
      }} />

      {/* Content */}
      <div ref={labelRef} style={{
        position: 'relative', zIndex: 3, opacity: 0,
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(48px, 9vw, 120px)',
        fontWeight: 800,
        letterSpacing: '-3px',
        lineHeight: 1,
        color: 'transparent',
        WebkitTextStroke: '1px rgba(255,255,255,0.15)',
        maxWidth: 1200,
        margin: '0 auto 32px',
      }}>
        THE PHILOSOPHY
      </div>

      <p ref={textRef} style={{
        position: 'relative', zIndex: 3, opacity: 0,
        fontSize: 'clamp(18px, 2vw, 24px)',
        color: 'var(--text-dim)',
        lineHeight: 1.7,
        maxWidth: '560px',
        margin: '0 0 0 40px',
      }}>
        Every line of code is an opportunity to create something that moves people.
        I build with intention — not just to solve problems, but to craft experiences
        that feel inevitable.
      </p>
    </section>
  )
}
