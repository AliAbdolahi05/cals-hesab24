
import React, { useEffect, useRef } from 'react'
export default function ParticlesBackground({ count = 80 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d')
    let w, h, raf; const DPR = window.devicePixelRatio || 1
    const particles = Array.from({length: count}).map(()=>({ x: Math.random(), y: Math.random(), vx: (Math.random()-0.5)*0.0005, vy: (Math.random()-0.5)*0.0005, r: Math.random()*2+0.6 }))
    function resize(){ w=canvas.clientWidth; h=canvas.clientHeight; canvas.width=w*DPR; canvas.height=h*DPR; ctx.setTransform(DPR,0,0,DPR,0,0) }
    const onResize=()=>resize(); resize(); window.addEventListener('resize', onResize)
    function step(){ ctx.clearRect(0,0,w,h); ctx.fillStyle='rgba(255,255,255,0.7)'; particles.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>1) p.vx*=-1; if(p.y<0||p.y>1) p.vy*=-1; ctx.beginPath(); ctx.arc(p.x*w, p.y*h, p.r, 0, Math.PI*2); ctx.fill() }); raf=requestAnimationFrame(step) }
    raf=requestAnimationFrame(step); return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [count])
  return <canvas ref={ref} className="fixed inset-0 -z-20 opacity-20 pointer-events-none" />
}
