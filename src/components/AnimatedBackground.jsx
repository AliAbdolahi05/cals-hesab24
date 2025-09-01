
import React from 'react'
export default function AnimatedBackground(){
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-fuchsia-600/25 blur-[120px] animate-pulse"></div>
      <div className="absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-[120px] animate-pulse [animation-delay:400ms]"></div>
    </div>
  )
}
