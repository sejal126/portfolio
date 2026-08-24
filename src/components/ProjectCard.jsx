import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProjectCard({project}){
  return (
    <motion.article className="card" whileHover={{translateY:-6}} whileTap={{scale:0.98}} transition={{duration:0.18}}>
      {project.image && (
        <img className="project-image" src={project.image} alt={project.alt || project.title} loading="lazy" />
      )}
      <div className="title"><Link to={`/projects/${project.slug}`} style={{color:'inherit',textDecoration:'none'}}>{project.title}</Link></div>
      <div className="tech">{project.tech}</div>
      <p>{project.description}</p>
      <div style={{display:'flex',gap:8,marginTop:8}}>
        {project.live && <a className="inline-link" href={project.live} target="_blank" rel="noreferrer">Live Demo</a>}
        {project.github && <a className="inline-link" href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
    </motion.article>
  )
}
