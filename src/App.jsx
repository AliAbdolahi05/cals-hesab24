
import React, { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AnimatedBackground from './components/AnimatedBackground'
import ParticlesBackground from './components/ParticlesBackground'
import { trackPageview } from './analytics'

const Home = lazy(()=> import('./pages/Home'))
const Currency = lazy(()=> import('./pages/Currency'))
const Age = lazy(()=> import('./pages/Age'))
const BMI = lazy(()=> import('./pages/BMI'))
const BMR = lazy(()=> import('./pages/BMR'))
const Discount = lazy(()=> import('./pages/Discount'))

function UsePageViews(){ const loc = useLocation(); useEffect(()=> { trackPageview(loc.pathname + loc.search) }, [loc]); return null }
function PageTransition({ children }){
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:.35}}>
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export default function App(){
  return (
    <div dir="rtl">
      <UsePageViews />
      <ParticlesBackground count={80} />
      <AnimatedBackground />
      <nav className="sticky top-0 z-20 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" className="w-8 h-8 rounded-xl" alt="logo" />
            <span className="font-bold">ماشین‌حساب‌های کاربردی</span>
          </Link>
          <div className="flex gap-2 text-sm">
            <Link className="px-3 py-2 rounded-xl hover:bg-white/10" to="/currency">نرخ ارز</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-white/10" to="/age">سن</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-white/10" to="/bmi">BMI</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-white/10" to="/bmr">BMR</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-white/10" to="/discount">تخفیف</Link>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <PageTransition>
          <Suspense fallback={<div className="text-neutral-300">در حال بارگذاری…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/currency" element={<Currency />} />
              <Route path="/age" element={<Age />} />
              <Route path="/bmi" element={<BMI />} />
              <Route path="/bmr" element={<BMR />} />
              <Route path="/discount" element={<Discount />} />
            </Routes>
          </Suspense>
        </PageTransition>
        <footer className="mt-12 text-center text-sm text-neutral-400">© {new Date().getFullYear()} — ساخته‌شده با عشق 💜</footer>
      </main>
    </div>
  )
}
