import React from 'react'
import Button from '../components/Button'
import tokens from '../styles/tokens'

export default function Styleguide(){
  return (
    <main className="container">
      <h2>Styleguide</h2>
      <section className="card" style={{marginTop:12}}>
        <h3>Tokens</h3>
        <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(tokens,null,2)}</pre>
      </section>

      <section className="card" style={{marginTop:12}}>
        <h3>Buttons</h3>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <Button>Primary</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>
    </main>
  )
}
