
import React from 'react'
export default function Button({ className='', variant='primary', ...props }){
  const base = 'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm transition';
  const variants = {
    primary: 'bg-brand hover:bg-violet-600 text-white shadow-lg',
    glass: 'bg-white/5 hover:bg-white/10 border border-white/10 text-white',
    ghost: 'hover:bg-white/10'
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
