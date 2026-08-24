import React, { useState, useRef, useEffect } from 'react'

const resumes = [
  {
    key: 'pm',
    label: 'Project Manager',
    file: '/portfolio/resumes/Sajal_Rathi_Resume_PM.pdf',
  },
  {
    key: 'aiml',
    label: 'AI / ML Engineer',
    file: '/portfolio/resumes/Sajal_Rathi_Iris_GenAI_v9.pdf',
  },
  {
    key: 'data',
    label: 'Data Analyst',
    file: '/portfolio/resumes/Sajal_Rathi_DataAnalyst_Final.pdf',
  },
  {
    key: 'frontend',
    label: 'Frontend Developer',
    file: '/portfolio/resumes/Sajal_Rathi_Frontend_Final.pdf',
  },
]

export default function ResumeDownload() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div style={{ position: 'relative' }} ref={ref}>
      <button
        className="resume-btn"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        ↓ Resume
        <span style={{
          display: 'inline-block', marginLeft: 4, fontSize: 10,
          transform: open ? 'rotate(180deg)' : 'rotate(0)',
          transition: 'transform 0.2s'
        }}>▼</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute', bottom: '110%', right: 0,
          background: '#0e1420',
          border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: 10, overflow: 'hidden', minWidth: 210,
          boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          zIndex: 200,
        }}>
          <div style={{
            padding: '8px 14px 6px',
            fontSize: 11, color: '#4a5568',
            letterSpacing: '0.08em', textTransform: 'uppercase',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            Choose version
          </div>
          {resumes.map(r => (
            <a
              key={r.key}
              href={r.file}
              download
              onClick={() => setOpen(false)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '12px 16px',
                color: '#94a3b8', fontSize: 13,
                textDecoration: 'none',
                cursor: 'pointer', fontFamily: 'inherit',
                transition: 'background 0.15s, color 0.15s',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(99,102,241,0.08)'
                e.currentTarget.style.color = '#e2e8f0'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#94a3b8'
              }}
            >
              {r.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
