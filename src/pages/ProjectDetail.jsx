import React from 'react'
import { useParams, Link } from 'react-router-dom'
import projects from '../data/projects'
import { motion } from 'framer-motion'

export default function ProjectDetail(){
  const { slug } = useParams()
  const project = projects.find(p => p.slug === slug)
  if(!project) return (
    <main className="container">
      <h2>Project not found</h2>
      <p>Try returning to <Link to="/">home</Link>.</p>
    </main>
  )

  return (
    <main className="container">
      <motion.article className="card" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.36}}>
        {project.image && <img src={project.image} alt={project.alt || project.title} style={{width:'100%',borderRadius:8,marginBottom:16}} loading="lazy" />}
        <h2>{project.title}</h2>
        <div className="muted">{project.tech}</div>
        <p style={{marginTop:12}}>{project.description}</p>
        <ul style={{marginTop:12}}>
          {project.details.map((d,i) => <li key={i} className="muted">{d}</li>)}
        </ul>
        <div style={{marginTop:12,display:'flex',gap:8}}>
          {project.live && <a className="inline-link" href={project.live} target="_blank" rel="noreferrer">Live Demo</a>}
          {project.github && <a className="inline-link" href={project.github} target="_blank" rel="noreferrer">Repository</a>}
        </div>
        <div style={{marginTop:12}}>
          <Link to="/">← Back</Link>
        </div>
      </motion.article>
    </main>
  )
}
