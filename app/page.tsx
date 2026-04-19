'use client';
import { useState } from 'react';
export default function ScreenTimePage() {
  const [form, setForm] = useState({ socialMediaHours:'', streamingHours:'', gamingHours:'', workScreenHours:'', readingHours:'', otherHours:'', weekVsWeekend:'', biggestDistraction:'', goals:'' });
  const [output, setOutput] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const gen = async () => { setLoading(true); setError(''); setOutput(''); try { const r = await fetch('/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); const d = await r.json(); if(!r.ok)throw new Error(d.error||'failed'); setOutput(d.result); }catch(e:any){setError(e.message);}finally{setLoading(false);} };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10"><h1 className="text-4xl font-bold text-pink-400 mb-2">📱 Screen Time Report & Digital Detox</h1><p className="text-gray-400">Understand your digital habits and get a personalized detox plan.</p></header>
        <div className="space-y-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-pink-400">Screen Time Data (average daily hours)</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm text-gray-400 mb-1">Social media</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="2.5" value={form.socialMediaHours} onChange={e=>setForm({...form,socialMediaHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Streaming (YouTube/Netflix)</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="3" value={form.streamingHours} onChange={e=>setForm({...form,streamingHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Gaming</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="1" value={form.gamingHours} onChange={e=>setForm({...form,gamingHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Work/productivity screens</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="6" value={form.workScreenHours} onChange={e=>setForm({...form,workScreenHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Reading (e-books/articles)</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="1" value={form.readingHours} onChange={e=>setForm({...form,readingHours:e.target.value})}/></div>
              <div><label className="block text-sm text-gray-400 mb-1">Other</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="0.5" value={form.otherHours} onChange={e=>setForm({...form,otherHours:e.target.value})}/></div>
            </div>
            <div><label className="block text-sm text-gray-400 mb-1">Week vs Weekend pattern</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="e.g. Much more scrolling on weekends" value={form.weekVsWeekend} onChange={e=>setForm({...form,weekVsWeekend:e.target.value})}/></div>
            <div><label className="block text-sm text-gray-400 mb-1">Biggest distraction / problematic app</label><input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" placeholder="e.g. TikTok, Instagram, YouTube" value={form.biggestDistraction} onChange={e=>setForm({...form,biggestDistraction:e.target.value})}/></div>
            <div><label className="block text-sm text-gray-400 mb-1">Digital wellness goals</label><textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" rows={2} placeholder="e.g. reduce social media, more offline time, better sleep" value={form.goals} onChange={e=>setForm({...form,goals:e.target.value})}/></div>
            <button onClick={gen} disabled={loading} className="w-full py-3 rounded-lg font-semibold bg-pink-600 hover:bg-pink-500 transition-all disabled:opacity-50">{loading?'Analyzing...':'✨ Generate Report'}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          {output && <div className="bg-gray-800/50 border border-pink-500/30 rounded-xl p-6"><h3 className="text-lg font-semibold text-pink-400 mb-4">Screen Time Report & Digital Detox Plan</h3><div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div></div>}
        </div>
      </div>
    </div>
  );
}
