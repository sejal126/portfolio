import React from 'react'
import Button from './Button'
import { motion, useReducedMotion } from 'framer-motion'

export default function Header(){
  const reduce = useReducedMotion()
  const ani = reduce ? {} : { initial: {opacity:0,y:6}, animate: {opacity:1,y:0}, transition: {duration:0.5} }

  return (
    <header>
      <div className="container">
        <motion.div className="hero" aria-labelledby="hero-heading" {...ani}>
          <h1 id="hero-heading" className="hero-name">SAJAL RATHI</h1>
          <p className="hero-tag">Frontend developer focused on UI/UX — Bridging design and development to create seamless user experiences.</p>
          <div style={{marginTop:12}}>
            <Button as="a" href="#projects">See projects</Button>
          </div>
        </motion.div>
      </div>
    </header>
  )
}
