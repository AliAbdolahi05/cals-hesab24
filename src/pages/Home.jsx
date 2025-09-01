
import React, { lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
const CurrencyWidget = lazy(()=> import('../components/CurrencyWidget'))
export default function Home(){
  return (<>
    <Helmet>
      <title>ماشین‌حساب‌های کاربردی | نرخ ارز، BMI، سن، BMR و...</title>
      <meta name="description" content="مجموعه‌ای از ماشین‌حساب‌های دقیق و سریع: نرخ ارز لحظه‌ای، BMI، محاسبه سن، BMR، تخفیف و..." />
      <script type="application/ld+json">{`
        { "@context": "https://schema.org", "@type": "WebApplication", "name": "ماشین‌حساب‌های کاربردی", "applicationCategory":"BusinessApplication", "operatingSystem": "All" }
      `}</script>
    </Helmet>
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 mb-8">
      <div className="absolute -z-10 left-1/2 -top-24 -translate-x-1/2 h-[420px] w-[800px] rounded-full blur-[120px] bg-gradient-to-tr from-fuchsia-600/30 to-amber-500/20"></div>
      <div className="relative">
        <div className="flex items-center gap-3">
          <img src="/logo.png" className="w-12 h-12 rounded-2xl" alt="logo"/>
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">ماشین‌حساب‌های کاربردی</h1>
            <p className="text-neutral-300 text-sm">سریع، دقیق و زیبا — برای استفاده روزمره</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a href="/currency" className="px-4 py-2 rounded-2xl bg-brand text-white inline-block hover:scale-[1.02] transition">نرخ ارز لحظه‌ای</a>
          <a href="/bmi" className="px-4 py-2 rounded-2xl bg-white/10 border border-white/10 inline-block hover:bg-white/15 transition">BMI</a>
        </div>
        <div className="absolute -right-10 bottom-2 w-40 h-40 rounded-full bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/20 blur-2xl translate-y-2 will-change-transform [transform:translateZ(0)]"></div>
      </div>
    </section>
    <Suspense fallback={<div className="rounded-3xl border border-white/10 bg-white/5 p-5">در حال بارگذاری نرخ‌ها…</div>}>
      <CurrencyWidget />
    </Suspense>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">BMI</div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">محاسبه سن</div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">BMR/کالری</div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5">تخفیف</div>
    </div>
  </>)
}
