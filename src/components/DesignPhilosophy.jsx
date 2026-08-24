import React from 'react'
import { motion } from 'framer-motion'

export default function DesignPhilosophy() {
  const principles = [
    {
      icon: '👁️',
      title: 'User-Centric',
      description: 'Every pixel serves a purpose. I design for real users with real needs, prioritizing accessibility and clarity.'
    },
    {
      icon: '✨',
      title: 'Minimalist Beauty',
      description: 'Less is more. Clean typography, spacious layouts, and intentional use of whitespace create breathing room.'
    },
    {
      icon: '⚡',
      title: 'Performance First',
      description: 'Beautiful designs must be fast. I optimize animations, load times, and interactions for seamless experiences.'
    },
    {
      icon: '🎨',
      title: 'Consistency',
      description: 'Design systems establish rules. Tokens, components, and patterns ensure cohesive, scalable interfaces.'
    },
    {
      icon: '♿',
      title: 'Inclusive Design',
      description: 'Accessibility is non-negotiable. WCAG compliance, semantic HTML, and keyboard navigation are built-in.'
    },
    {
      icon: '🔄',
      title: 'Iterative Growth',
      description: 'Feedback drives improvement. I test, measure, and iterate to refine designs based on real user data.'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  return (
    <section className="design-philosophy fade-up">
      <div className="section-header">
        <h2>Design Philosophy</h2>
        <p className="section-subtitle">
          My approach to creating digital experiences that are beautiful, accessible, and purposeful.
        </p>
      </div>

      <motion.div 
        className="principles-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {principles.map((principle, index) => (
          <motion.div 
            key={index}
            className="principle-card"
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
          >
            <div className="principle-icon">{principle.icon}</div>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="design-values">
        <h3>Core Values</h3>
        <div className="values-list">
          <div className="value-item">
            <span className="value-label">Simplicity</span>
            <span className="value-desc">Remove unnecessary complexity, keep interfaces intuitive</span>
          </div>
          <div className="value-item">
            <span className="value-label">Intentionality</span>
            <span className="value-desc">Every element has purpose, every interaction is deliberate</span>
          </div>
          <div className="value-item">
            <span className="value-label">Accessibility</span>
            <span className="value-desc">Design for all users, regardless of ability or device</span>
          </div>
          <div className="value-item">
            <span className="value-label">Performance</span>
            <span className="value-desc">Beautiful experiences must load and interact smoothly</span>
          </div>
        </div>
      </div>
    </section>
  )
}
