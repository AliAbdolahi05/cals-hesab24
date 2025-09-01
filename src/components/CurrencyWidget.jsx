
import React, { useEffect, useMemo, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import Button from '../ui/Button'
const SYMBOLS = [
  { key: "usd_sell", label: "دلار (فروش تهران)" },
  { key: "eur", label: "یورو" },
  { key: "gbp", label: "پوند" },
  { key: "aed_sell", label: "درهم دوبی (فروش)" },
  { key: "try", label: "لیر ترکیه" },
];
function toTS(daysAgo=0){ const d = new Date(); d.setHours(23,59,59,999); d.setDate(d.getDate() - daysAgo); return Math.floor(d.getTime()/1000); }
export default function CurrencyWidget(){
  const [toman, setToman] = useState(JSON.parse(localStorage.getItem('toman')||'false'));
  const [symbol, setSymbol] = useState(localStorage.getItem('curr_symbol') || 'usd_sell');
  const [range, setRange] = useState(Number(localStorage.getItem('curr_range') || 30));
  const [data, setData] = useState(null); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const fetchLatest = async () => { const r = await fetch(`${import.meta.env.VITE_PROXY_BASE || ''}/api/navasan?fn=latest`, { cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
  const fetchOHLC = async () => { const end=toTS(0), start=toTS(range); const r = await fetch(`${import.meta.env.VITE_PROXY_BASE || ''}/api/navasan?fn=ohlcSearch&item=${symbol}&start=${start}&end=${end}`, { cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
  const refresh = async () => { try { setLoading(true); setError(""); const [latest, ohlc] = await Promise.all([fetchLatest(), fetchOHLC()]); setData({ latest, ohlc }); } catch(e){ setError("خطا در دریافت نرخ‌ها"); } finally { setLoading(false); } };
  useEffect(()=>{ refresh(); const id=setInterval(refresh, 60*60*1000); return ()=>clearInterval(id); }, []);
  useEffect(()=>{ localStorage.setItem('toman', JSON.stringify(toman)); }, [toman]);
  useEffect(()=>{ localStorage.setItem('curr_symbol', symbol); localStorage.setItem('curr_range', String(range)); if(data) refresh(); }, [symbol, range]);
  const list = useMemo(()=> !data?.latest ? [] : SYMBOLS.map(s=>{ const row = data.latest[s.key]; return { code: s.key, label: s.label, value: row?.value ? Number(row.value) : null, change: row?.change ?? null }; }), [data]);
  const chartData = useMemo(()=> (Array.isArray(data?.ohlc)? data.ohlc: []).map(r=>({ x: String(r.date||r.timestamp), close: Number(r.close) })), [data]);
  const fmt = (n)=> new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(isNaN(n)?0:n);
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-5 shadow-glass">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="text-lg font-extrabold">نرخ ارز محبوب</h3>
        <div className="flex items-center gap-3">
          <select className="rounded-xl border border-white/15 bg-white/10 px-3 py-1 text-sm" value={symbol} onChange={e=>setSymbol(e.target.value)}>
            {SYMBOLS.map(s=> <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
          <select className="rounded-xl border border-white/15 bg-white/10 px-3 py-1 text-sm" value={range} onChange={e=>setRange(Number(e.target.value))}>
            <option value={7}>۷ روز</option><option value={30}>۳۰ روز</option><option value={90}>۹۰ روز</option><option value={180}>۱۸۰ روز</option><option value={365}>۱ سال</option>
          </select>
          <label className="text-xs text-neutral-300 inline-flex items-center gap-2"><input type="checkbox" checked={toman} onChange={e=>setToman(e.target.checked)} />نمایش به تومان</label>
          <Button variant="glass" onClick={refresh} disabled={loading}>به‌روزرسانی</Button>
        </div>
      </div>
      {error && <div className="text-red-400 mb-2">{error}</div>}
      {!data ? <div className="text-neutral-400">{loading?'در حال دریافت...':'نرخ‌ها حاضر نیستند.'}</div> : (<>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-3">
          {list.map(it => (
            <div key={it.code} className="p-3 rounded-2xl border border-white/10 bg-white/5">
              <div className="text-xs text-neutral-300">{it.label}</div>
              <div className="font-extrabold text-lg">{it.value ? (toman ? fmt(it.value/10)+' تومان' : fmt(it.value)+' ریال') : '—'}</div>
              <div className="text-xs text-neutral-400">{it.change != null ? 'تغییر روز: '+fmt(it.change) : ''}</div>
            </div>
          ))}
        </div>
        <div className="h-64 w-full rounded-2xl border border-white/10 bg-white/5 p-2">
          {chartData.length===0 ? <div className="text-neutral-400 p-4">دادهٔ نمودار در دسترس نیست.</div> : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="currentColor" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="currentColor" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="x" tick={{fontSize:10}} />
                <YAxis tick={{fontSize:10}} tickFormatter={(v)=> toman?fmt(v/10):fmt(v)} />
                <Tooltip formatter={(v)=> toman?fmt(v/10)+' تومان':fmt(v)+' ریال'} />
                <Area type="monotone" dataKey="close" stroke="currentColor" fillOpacity={1} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </>)}
    </div>
  )
}
