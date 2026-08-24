import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function DesignSystemShowcase() {
  const [activeTab, setActiveTab] = useState('colors')

  const colors = [
    { name: 'Primary Purple', value: '#7c3aed', token: '--accent' },
    { name: 'Secondary Cyan', value: '#06b6d4', token: '--accent-2' },
    { name: 'Success Green', value: '#16a34a', token: '--success' },
    { name: 'Dark Background', value: '#0f1720', token: '--bg' },
    { name: 'Surface', value: '#0b1220', token: '--surface' },
    { name: 'Card', value: '#111827', token: '--card' },
    { name: 'Text Primary', value: '#e6e7ea', token: '--text' },
    { name: 'Text Muted', value: '#9ca3af', token: '--muted' }
  ]

  const typography = [
    { size: '12px', name: 'Small', token: '--fs-0', example: 'Caption text' },
    { size: '14px', name: 'Small-Medium', token: '--fs-1', example: 'Body small' },
    { size: '16px', name: 'Body', token: '--fs-2', example: 'Regular body text' },
    { size: '20px', name: 'Medium', token: '--fs-3', example: 'Subheading' },
    { size: '28px', name: 'Large', token: '--fs-4', example: 'Section heading' },
    { size: '36px', name: 'XL', token: '--fs-5', example: 'Page title' }
  ]

  const spacing = [
    { value: '4px', token: '--gap / 4', use: 'Micro spacing' },
    { value: '8px', token: '--gap / 2', use: 'Tight spacing' },
    { value: '16px', token: '--gap', use: 'Standard gap' },
    { value: '24px', token: '--gap * 1.5', use: 'Comfortable spacing' },
    { value: '32px', token: '--gap * 2', use: 'Section spacing' },
    { value: '48px', token: '--gap * 3', use: 'Large section gap' }
  ]

  const components = [
    { 
      name: 'Button Primary', 
      class: 'btn btn-primary',
      description: 'Main call-to-action button'
    },
    { 
      name: 'Button Ghost', 
      class: 'btn btn-ghost',
      description: 'Secondary button, less emphasis'
    },
    { 
      name: 'Card', 
      class: 'card',
      description: 'Content container with shadow'
    },
    { 
      name: 'Skill Badge', 
      class: 'skill',
      description: 'Tag for skills and technologies'
    }
  ]

  return (
    <section className="design-system-showcase fade-up">
      <div className="section-header">
        <h2>Design System</h2>
        <p className="section-subtitle">
          A carefully crafted system of tokens, components, and patterns that power this portfolio.
        </p>
      </div>

      {/* Tabs */}
      <div className="ds-tabs">
        <button 
          className={`ds-tab ${activeTab === 'colors' ? 'active' : ''}`}
          onClick={() => setActiveTab('colors')}
        >
          🎨 Colors
        </button>
        <button 
          className={`ds-tab ${activeTab === 'typography' ? 'active' : ''}`}
          onClick={() => setActiveTab('typography')}
        >
          📝 Typography
        </button>
        <button 
          className={`ds-tab ${activeTab === 'spacing' ? 'active' : ''}`}
          onClick={() => setActiveTab('spacing')}
        >
          📏 Spacing
        </button>
        <button 
          className={`ds-tab ${activeTab === 'components' ? 'active' : ''}`}
          onClick={() => setActiveTab('components')}
        >
          🔷 Components
        </button>
      </div>

      {/* Colors Tab */}
      {activeTab === 'colors' && (
        <motion.div 
          className="ds-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="colors-grid">
            {colors.map((color, idx) => (
              <motion.div 
                key={idx}
                className="color-item"
                whileHover={{ scale: 1.05 }}
              >
                <div className="color-swatch" style={{ backgroundColor: color.value }}></div>
                <div className="color-info">
                  <h4>{color.name}</h4>
                  <p className="color-value">{color.value}</p>
                  <p className="color-token">{color.token}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Typography Tab */}
      {activeTab === 'typography' && (
        <motion.div 
          className="ds-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="typography-grid">
            {typography.map((typo, idx) => (
              <motion.div 
                key={idx}
                className="typography-item"
                whileHover={{ x: 4 }}
              >
                <div style={{ fontSize: typo.size }} className="typo-example">
                  {typo.example}
                </div>
                <div className="typo-info">
                  <p className="typo-name">{typo.name}</p>
                  <p className="typo-specs">{typo.size} • {typo.token}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Spacing Tab */}
      {activeTab === 'spacing' && (
        <motion.div 
          className="ds-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="spacing-grid">
            {spacing.map((space, idx) => (
              <motion.div 
                key={idx}
                className="spacing-item"
                whileHover={{ scale: 1.02 }}
              >
                <div className="spacing-visual">
                  <div className="spacing-box" style={{ width: space.value, height: space.value }}></div>
                </div>
                <div className="spacing-info">
                  <h4>{space.value}</h4>
                  <p className="spacing-token">{space.token}</p>
                  <p className="spacing-use">{space.use}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Components Tab */}
      {activeTab === 'components' && (
        <motion.div 
          className="ds-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="components-grid">
            {components.map((comp, idx) => (
              <motion.div 
                key={idx}
                className="component-item"
                whileHover={{ y: -4 }}
              >
                <div className="component-preview">
                  {comp.class === 'btn btn-primary' && (
                    <button className={comp.class}>Click me</button>
                  )}
                  {comp.class === 'btn btn-ghost' && (
                    <button className={comp.class}>Click me</button>
                  )}
                  {comp.class === 'card' && (
                    <div className={comp.class} style={{ padding: '16px' }}>
                      Card component
                    </div>
                  )}
                  {comp.class === 'skill' && (
                    <span className={comp.class}>React</span>
                  )}
                </div>
                <div className="component-info">
                  <h4>{comp.name}</h4>
                  <p>{comp.description}</p>
                  <code>.{comp.class.split(' ').join('.')}</code>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="ds-note">
        <p>
          <strong>Design-First Approach:</strong> This portfolio is built on a comprehensive design system. 
          Every color, spacing value, and component is intentionally crafted to create a cohesive, accessible, 
          and performant user experience. The system scales from micro-interactions to full-page layouts.
        </p>
      </div>
    </section>
  )
}
