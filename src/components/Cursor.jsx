import React, { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0
    const move = e => { mx = e.clientX; my = e.clientY }
    window.addEventListener('mousemove', move)

    let raf
    const loop = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (dotRef.current)  dotRef.current.style.transform  = `translate(${mx}px,${my}px) translate(-50%,-50%)`
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    const over  = () => { if(ringRef.current){ ringRef.current.style.width='60px'; ringRef.current.style.height='60px'; ringRef.current.style.opacity='0.6' }}
    const out   = () => { if(ringRef.current){ ringRef.current.style.width='36px'; ringRef.current.style.height='36px'; ringRef.current.style.opacity='1' }}
    document.querySelectorAll('a,button').forEach(el => { el.addEventListener('mouseenter',over); el.addEventListener('mouseleave',out) })

    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
