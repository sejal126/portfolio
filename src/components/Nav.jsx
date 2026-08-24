import React, { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="/" className="nav-logo">SR<span>.</span></a>
      <div className="nav-links">
        <a href="#about"    className="nav-link">About</a>
        <a href="#experience" className="nav-link">Experience</a>
        <a href="#projects" className="nav-link">Work</a>
        <a href="#contact"  className="nav-link">Contact</a>
        <a href="https://github.com/sejal126" target="_blank" rel="noreferrer" className="nav-cta">GitHub ↗</a>
      </div>
    </nav>
  )
}
