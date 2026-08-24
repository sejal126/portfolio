import React from 'react'
import Cursor     from './components/Cursor'
import Nav        from './components/Nav'
import Hero       from './components/Hero'
import Philosophy from './components/Philosophy'
import About      from './components/About'
import Experience from './components/Experience'
import Projects   from './components/Projects'
import JobOffer   from './components/JobOffer'
import Contact    from './components/Contact'

export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <Philosophy />
      <About />
      <Experience />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px 80px' }}>
        <div className="section-marker" style={{ marginBottom: 16 }}>Career milestone</div>
        <JobOffer />
      </div>
      <Projects />
      <Contact />
      <footer className="footer">
        <span className="footer-copy">© 2026 Sajal Rathi · Dehradun, India</span>
        <div className="footer-links">
          <a href="https://github.com/sejal126"           target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
          <a href="https://linkedin.com/in/sajalrathi126" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
          <a href="https://leetcode.com/u/sejalrathi126"  target="_blank" rel="noreferrer" className="footer-link">LeetCode</a>
        </div>
      </footer>
    </>
  )
}
